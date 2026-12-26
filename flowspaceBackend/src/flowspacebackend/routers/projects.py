from fastapi import APIRouter,HTTPException,status
from flowspacebackend.models.user import Project, Workspace
from flowspacebackend.routers.auth import CurrentUser, DbDependency
from flowspacebackend.schemas.workspace import ProjectCreate, ProjectResponse, WorkspaceCreate, WorkspaceResponse

router = APIRouter(prefix="/workspace/{workspace_id}/projects",tags=["Projects"])

@router.post("",response_model=ProjectResponse,status_code=status.HTTP_201_CREATED)
def create_project(workspace_id:int,project:ProjectCreate,user:CurrentUser,db:DbDependency):
    workspace = db.query(Workspace).where(Workspace.id == workspace_id,Workspace.owner_id == user.id).first()

    if not workspace:
        raise HTTPException( status_code=status.HTTP_404_NOT_FOUND,detail="Workspace not found")
    new_project = Project(
        name=project.name,
        description=project.description,
        workspace_id=workspace.id
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    return new_project

@router.get("",response_model=list[ProjectResponse],status_code=status.HTTP_200_OK)
def get_projects(workspace_id:int,user:CurrentUser,db:DbDependency):
    workspace = db.query(Workspace).where(Workspace.id == workspace_id,Workspace.owner_id == user.id).first()

    if not workspace:
        raise HTTPException( status_code=status.HTTP_404_NOT_FOUND,detail="Workspace not found")
    projects = db.query(Project).where(Project.workspace_id == workspace_id).all()

    return projects


@router.get(
    "/{project_id}",
    response_model=ProjectResponse,
    status_code=status.HTTP_200_OK
)
def get_project(
    workspace_id: int,
    project_id: int,
    user: CurrentUser,
    db: DbDependency
):
    project = (
        db.query(Project)
        .join(Workspace, Project.workspace_id == Workspace.id)
        .filter(
            Project.id == project_id,
            Project.workspace_id == workspace_id,
            Workspace.owner_id == user.id
        )
        .first()
    )

    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found"
        )

    return project