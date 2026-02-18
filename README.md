# Recipe Maker

An AI-powered recipe generation application that detects ingredients from images using YOLOv8 and generates personalized recipes using Google Gemini AI.

## Features

- **Image-based Ingredient Detection**: Upload images and automatically detect ingredients using YOLO object detection
- **AI Recipe Generation**: Generate customized recipes based on detected ingredients using Google Gemini AI
- **User Authentication**: Secure signup/login with JWT authentication
- **Customizable Recipes**: Specify meal type, cuisine, and serving size
- **Rate Limiting**: API protection with rate limiting to prevent abuse

## Tech Stack

### Frontend
- React 19 with Vite
- Tailwind CSS for styling
- React Router for navigation
- Three.js / React Three Fiber for 3D elements

### Backend
- FastAPI (Python)
- YOLO (Ultralytics) for ingredient detection
- Google Gemini AI for recipe generation
- PostgreSQL with SQLAlchemy ORM
- JWT Authentication with bcrypt
- SlowAPI for rate limiting

## Project Structure

```
recepie_maker/
├── backend/
│   ├── main.py              # FastAPI app, routes, YOLO model
│   ├── auth.py              # Password hashing, JWT utilities
│   ├── authentication_route.py  # Auth endpoints (signup/login)
│   ├── database.py          # Database connection
│   ├── models.py            # SQLAlchemy models
│   ├── middleware.py        # Auth middleware
│   ├── epoch30.pt           # YOLO model weights
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main app with routes
│   │   ├── components/      # UI components
│   │   ├── Authentication/  # Login/Signup pages
│   │   └── utils/           # API utilities
│   └── package.json         # Node dependencies
└── README.md
```

## Installation

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
# Create .env file with:
# DATABASE_URL=postgresql://user:password@localhost/recipe_db
# SECRET_KEY=your-secret-key
# GEMINI_API_KEY=your-gemini-api-key

# Run the server
uvicorn main:app --reload
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

## Environment Variables

### Backend (.env)
| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `SECRET_KEY` | JWT signing secret |
| `GEMINI_API_KEY` | Google Gemini API key |

## API Endpoints

### Authentication
- `POST /auth/signup` - Create new user account
- `POST /auth/login` - Login and get JWT token

### Recipes
- `POST /detect-ingredients` - Upload images to detect ingredients (10 req/min)
- `POST /generate-recipe` - Generate recipe from ingredients (1 req/min)

## Usage

1. Create an account or login
2. Upload images of your ingredients
3. Review detected ingredients and add/remove as needed
4. Select meal type, cuisine, and servings
5. Generate your personalized recipe!

## License

MIT
