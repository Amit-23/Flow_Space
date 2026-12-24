from datetime import datetime
from pydantic import BaseModel,ConfigDict


class WorkspaceCreate(BaseModel):
    name:str
    description:str

class WorkspaceResponse(BaseModel):
    id:int
    name:str
    description:str
    owner_id:int
    created_at:datetime
    updated_at:datetime

class ProjectCreate(BaseModel):
    name:str
    description:str | None = None


class ProjectResponse(BaseModel):
    id:int
    name:str
    description:str | None  
    workspace_id:int
    created_at:datetime
    updated_at:datetime
    model_config = ConfigDict(from_attributes=True)





