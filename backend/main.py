from contextlib import asynccontextmanager
from fastapi import FastAPI, UploadFile, File, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
from PIL import Image
from pydantic import BaseModel
from google import genai
import io
import os
from dotenv import load_dotenv
from database import engine, Base
import models
from models import User
from authentication_route import router as auth_router
from midlleware import get_current_user
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
load_dotenv()

# -------------------- RATE LIMITER --------------------
limiter = Limiter(key_func=get_remote_address)




# -------------------- FASTAPI APP --------------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield

app = FastAPI(lifespan=lifespan)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include authentication routes
app.include_router(auth_router)

# -------------------- YOLO MODEL --------------------
model = YOLO("epoch30.pt")
CONF_THRESHOLD = 0.15

# -------------------- SCHEMAS --------------------
class RecipeRequest(BaseModel):
    ingredients: list[str]
    mealType: str
    cuisine: str
    servings: int

# -------------------- INGREDIENT DETECTION --------------------
@app.post("/detect-ingredients")
@limiter.limit("10/minute")
async def detect_ingredients(
    request: Request,
    images: list[UploadFile] = File(...),
    current_user: User = Depends(get_current_user)
):
    detected = set()

    for img in images:
        contents = await img.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")

        results = model(image, verbose=False)

        for r in results:
            if r.boxes is None:
                continue

            for cls, conf in zip(r.boxes.cls, r.boxes.conf):
                if conf >= CONF_THRESHOLD:
                    label = model.names[int(cls)]
                    detected.add(label)

    return {"ingredients": sorted(detected)}

# -------------------- RECIPE GENERATION --------------------
def parse_recipe_text(text: str) -> dict:
    """Parse plain text recipe into structured JSON object."""
    lines = text.strip().split('\n')
    
    recipe = {
        "title": "",
        "ingredients": [],
        "steps": [],
        "cooking_time": "",
        "tips": ""
    }
    
    current_section = None
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
        
        line_lower = line.lower()
        
        # Detect section headers
        if line_lower.startswith("title:") or line_lower.startswith("recipe:"):
            recipe["title"] = line.split(":", 1)[1].strip().strip("*#")
            current_section = None
        elif "ingredient" in line_lower and (":" in line or line.startswith("#")):
            current_section = "ingredients"
        elif "step" in line_lower and "instruction" not in line_lower and (":" in line or line.startswith("#")):
            current_section = "steps"
        elif "instruction" in line_lower and (":" in line or line.startswith("#")):
            current_section = "steps"
        elif "direction" in line_lower and (":" in line or line.startswith("#")):
            current_section = "steps"
        elif "cooking time" in line_lower or "cook time" in line_lower or "time:" in line_lower:
            if ":" in line:
                recipe["cooking_time"] = line.split(":", 1)[1].strip()
            current_section = None
        elif "tip" in line_lower and (":" in line or line.startswith("#")):
            current_section = "tips"
        elif not recipe["title"] and (line.startswith("#") or line.startswith("**")):
            # First header is likely the title
            recipe["title"] = line.strip("#* ").strip()
        else:
            # Add content to current section
            if current_section == "ingredients":
                # Clean up ingredient line
                ingredient = line.lstrip("-*•0123456789.) ").strip()
                if ingredient and len(ingredient) > 1:
                    recipe["ingredients"].append(ingredient)
            elif current_section == "steps":
                # Clean up step line
                step = line.lstrip("-*•0123456789.) ").strip()
                if step and len(step) > 2:
                    recipe["steps"].append(step)
            elif current_section == "tips":
                tip = line.lstrip("-*•0123456789.) ").strip()
                if tip:
                    if recipe["tips"]:
                        recipe["tips"] += " " + tip
                    else:
                        recipe["tips"] = tip
    
    return recipe


@app.post("/generate-recipe")
@limiter.limit("1/minute")
def generate_recipe(request: Request, req: RecipeRequest, current_user: User = Depends(get_current_user)):
    try:
        prompt = f"""
You are a professional chef.
Create a {req.cuisine} {req.mealType} recipe for {req.servings} people.

Available Ingredients:
{", ".join(req.ingredients)}

Please provide the recipe in the following plain text format:

Title: [Recipe Name]

Ingredients:
- [ingredient 1 with quantity]
- [ingredient 2 with quantity]
...

Instructions:
1. [Step 1]
2. [Step 2]
...

Cooking Time: [total time]

Tips: [any helpful tips for this recipe]
"""

        # The client gets the API key from the environment variable `GEMINI_API_KEY`.
        client = genai.Client()

        response = client.models.generate_content(
             model="gemini-3-flash-preview", contents=prompt
        )
        recipe_text = response.text
        
        # Parse plain text into structured JSON
        recipe_json = parse_recipe_text(recipe_text)
        print(recipe_json)
        return {"recipe": recipe_json}

    except Exception as e:
        print("Error generating recipe:", e)
        return {"error": str(e)}
