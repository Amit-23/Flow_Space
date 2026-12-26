from datetime import date, datetime
from flowspacebackend.database import Base
from sqlalchemy import Date, DateTime, ForeignKey, String, Text, func,CheckConstraint
from sqlalchemy.orm import Mapped, mapped_column,relationship


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String,unique=True, index=True)
    hashed_password:Mapped[str]=mapped_column(String(255))
    
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )
    workspaces: Mapped[list["Workspace"]] = relationship("Workspace", back_populates="owner",cascade="all, delete-orphan")
    assigned_tasks: Mapped[list["Task"]] = relationship(
        "Task",
        back_populates="assignee",
        passive_deletes=True
    )

class Workspace(Base):
    __tablename__ = "workspaces"

    id:Mapped[int] = mapped_column(primary_key=True,index=True)
    name:Mapped[str] = mapped_column(String)
    description:Mapped[str] = mapped_column(String)
    owner_id:Mapped[int] = mapped_column(ForeignKey("users.id"))
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )
    owner:Mapped["User"] = relationship("User",back_populates="workspaces")

    projects:Mapped[list["Project"]] = relationship("Project",back_populates="workspace",cascade="all, delete-orphan")

class Project(Base):
    __tablename__ = "projects"
    id:Mapped[int] = mapped_column(primary_key=True,index=True)
    name:Mapped[str] = mapped_column(nullable=False)
    description:Mapped[str | None] = mapped_column(String)
    workspace_id:Mapped[int] = mapped_column(ForeignKey("workspaces.id"),index=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()

    )
    status: Mapped[str] = mapped_column(
    String(20),
    server_default="active"
    )
    workspace:Mapped["Workspace"] = relationship("Workspace",back_populates="projects")
    tasks: Mapped[list["Task"]] = relationship(
    "Task",
    back_populates="project",
    cascade="all, delete-orphan"
    )




class Task(Base):
    __tablename__ = "tasks"

    __table_args__ = (
        CheckConstraint(
            "status IN ('todo', 'in_progress', 'done')",
            name="ck_task_status"
        ),
        CheckConstraint(
            "priority IN ('low', 'medium', 'high', 'urgent')",
            name="ck_task_priority"
        ),
    )

    id: Mapped[int] = mapped_column(primary_key=True)

    title: Mapped[str] = mapped_column(String(255))

    description: Mapped[str | None] = mapped_column(Text)

    project_id: Mapped[int] = mapped_column(
        ForeignKey("projects.id"),
        index=True
    )

    assignee_id: Mapped[int | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"),
        index=True
    )

    status: Mapped[str] = mapped_column(
        String(20),
        server_default="todo"
    )

    priority: Mapped[str] = mapped_column(
        String(20),
        server_default="medium"
    )

    due_date: Mapped[date | None] = mapped_column(Date)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    project: Mapped["Project"] = relationship(
        "Project",
        back_populates="tasks"
    )

    assignee: Mapped["User | None"] = relationship(
        "User",
        back_populates="assigned_tasks"
    )
