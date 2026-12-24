from fastapi import APIRouter,HTTPException,status
from flowspacebackend.models.user import Workspace
from flowspacebackend.routers.auth import CurrentUser, DbDependency
from flowspacebackend.schemas.workspace import WorkspaceCreate, WorkspaceResponse

router = APIRouter(prefix="/workspace", tags=["Workspace"])

@router.post("/create",response_model=WorkspaceResponse,status_code=status.HTTP_201_CREATED)
def create_workspace(workspace:WorkspaceCreate,user:CurrentUser,db:DbDependency):
    new_workspace = Workspace(name=workspace.name,description=workspace.description,owner_id=user.id)

    db.add(new_workspace)
    db.commit()
    db.refresh(new_workspace)

    return new_workspace

@router.get("/get",response_model=list[WorkspaceResponse],status_code=status.HTTP_200_OK)
def get_workspaces(user:CurrentUser,db:DbDependency):
    data = db.query(Workspace).where(Workspace.owner_id == user.id)

    return data.all()

@router.get("/{workspace_id}",response_model=WorkspaceResponse)
def get_workspace(workspace_id:int,user:CurrentUser,db:DbDependency):
    workspace = db.query(Workspace).where(Workspace.id == workspace_id,Workspace.owner_id == user.id).first()
    if not workspace:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workspace not found")
    return workspace