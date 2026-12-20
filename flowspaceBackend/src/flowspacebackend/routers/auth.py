from typing import Annotated
from fastapi import APIRouter, Depends, Depends,status,HTTPException
from fastapi.security import OAuth2PasswordBearer
from flowspacebackend.database import get_db
from flowspacebackend.models.user import User
from flowspacebackend.schemas.user import UserCreate, UserLogin, UserResponse
from flowspacebackend.schemas.token import Token
from flowspacebackend.config import settings
from flowspacebackend.utils.security import create_access_token, hash_password, verify_password
from sqlalchemy.orm import Session
import jwt
router = APIRouter(prefix="/auth",tags=["Authentication"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

DbDependency = Annotated[Session,Depends(get_db)]
TokenDependency = Annotated[str,Depends(oauth2_scheme)]


@router.post("/register",response_model=UserResponse,status_code=status.HTTP_201_CREATED)
def register_user(user_create: UserCreate,db:DbDependency):
    exisiting_user = db.query(User).filter(User.email == user_create.email).first()

    if exisiting_user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Email already registered")
    
    hashed_password = hash_password(user_create.password)
    new_user = User(
        email=user_create.email,
        hashed_password=hashed_password
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


@router.post("/login",response_model=Token,status_code=status.HTTP_200_OK)
def login_user(user_data:UserLogin,db:DbDependency):
    user = db.query(User).filter(User.email == user_data.email).first()
    password_verify = verify_password(user_data.password,user.hashed_password) if user else False

    if not user or not password_verify:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    token = create_access_token(user.id)

    return {"access_token": token, "token_type": "bearer"}


def get_current_user(token: TokenDependency, db: DbDependency):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired token",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        user_id = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except (jwt.InvalidTokenError, ValueError):
        raise credentials_exception

    user = db.get(User, int(user_id))

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return user

CurrentUser = Annotated[User,Depends(get_current_user)]

