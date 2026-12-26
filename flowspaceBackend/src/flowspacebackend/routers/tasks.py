from fastapi import APIRouter, HTTPException, status

from flowspacebackend.models.user import Task, Project, Workspace
from flowspacebackend.routers.auth import CurrentUser, DbDependency
from flowspacebackend.schemas.task import TaskCreate, TaskResponse
from flowspacebackend.schemas.task import (
    TaskCreate,
    TaskResponse,
    TaskStatusUpdate
)


router = APIRouter(
    prefix="/projects/{project_id}/tasks",
    tags=["Tasks"]
)

@router.post(
    "",
    response_model=TaskResponse,
    status_code=status.HTTP_201_CREATED
)
def create_task(
    project_id: int,
    task: TaskCreate,
    db: DbDependency,
    user: CurrentUser
):
    project = (
        db.query(Project)
        .join(Workspace, Project.workspace_id == Workspace.id)
        .filter(
            Project.id == project_id,
            Workspace.owner_id == user.id
        )
        .first()
    )

    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found"
        )

    new_task = Task(
        title=task.title,
        description=task.description,
        project_id=project.id,
        status=task.status.value,
        priority=task.priority.value,
        due_date=task.due_date
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return new_task



@router.get(
    "",
    response_model=list[TaskResponse],
    status_code=status.HTTP_200_OK
)
def get_tasks(
    project_id: int,
    db: DbDependency,
    user: CurrentUser
):
    project = (
        db.query(Project)
        .join(Workspace, Project.workspace_id == Workspace.id)
        .filter(
            Project.id == project_id,
            Workspace.owner_id == user.id
        )
        .first()
    )

    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found"
        )

    tasks = (
        db.query(Task)
        .filter(Task.project_id == project.id)
        .order_by(Task.created_at.desc())
        .all()
    )

    return tasks

@router.patch(
    "/{task_id}/status",
    response_model=TaskResponse,
    status_code=status.HTTP_200_OK
)
def update_task_status(
    project_id: int,
    task_id: int,
    task_update: TaskStatusUpdate,
    db: DbDependency,
    user: CurrentUser
):
    task = (
        db.query(Task)
        .join(Project, Task.project_id == Project.id)
        .join(Workspace, Project.workspace_id == Workspace.id)
        .filter(
            Task.id == task_id,
            Task.project_id == project_id,
            Workspace.owner_id == user.id
        )
        .first()
    )

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    task.status = task_update.status.value

    db.commit()
    db.refresh(task)

    return task