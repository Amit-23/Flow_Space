from fastapi import APIRouter
from flowspacebackend.routers.auth import CurrentUser, DbDependency
from flowspacebackend.schemas.token import Token
from flowspacebackend.schemas.user import UserResponse


router = APIRouter(prefix="/dashboard")

@router.get("/",response_model=UserResponse)
def user_dashboard(user:CurrentUser):
    return user