from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import SessionLocal
from models import User
from auth import hash_password, verify_password, create_access_token
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
router = APIRouter(prefix="/auth", tags=["Authentication"])


# -------------------- DEPENDENCY --------------------
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# -------------------- SCHEMAS --------------------
class UserCreate(BaseModel):
    username: str
    password: str


class UserLogin(BaseModel):
    username: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class UserResponse(BaseModel):
    id: int
    username: str

    class Config:
        from_attributes = True


# -------------------- ROUTES --------------------
@router.post("/signup",response_model=UserResponse,status_code=status.HTTP_201_CREATED)
@limiter.limit("2/minute")
def signup(request: Request, user:UserCreate,db: Session=Depends(get_db)):

    existing_user=db.query(User).filter(User.username==user.username).first()

    if existing_user:
        raise HTTPException(
            status_code= status.HTTP_400_BAD_REQUEST,
            detail="User already registered"
        )
    
    #create new user with hashed password

    hashed_password=hash_password(user.password)
    new_user= User(username=user.username,password=hashed_password)

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


@router.post("/login",response_model=Token)
@limiter.limit("2/minute")
def login(request: Request, user:UserLogin, db: Session=Depends(get_db)):

    db_user=db.query(User).filter(User.username==user.username).first()

    if not db_user:
        raise HTTPException(
            status_code= status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
            headers={"WWW-Authenticate": "Bearer"}
        )
    
    if not verify_password(user.password,db_user.password):
        raise HTTPException(
            status_code= status.HTTP_401_UNAUTHORIZED,
            detail= "Invalid Username or Password",
            headers={"WWW-Authenticate": "Bearer"}
        )
    
    access_token= create_access_token({"sub": db_user.username, "user_id": db_user.id})

    return {"access_token": access_token, "token_type": "bearer"}

