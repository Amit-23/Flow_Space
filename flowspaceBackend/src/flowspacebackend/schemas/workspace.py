from datetime import datetime
from pydantic import BaseModel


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
