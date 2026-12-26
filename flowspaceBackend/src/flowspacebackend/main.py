from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from flowspacebackend.database import Base,engine
from flowspacebackend.routers import auth, users, workspace,projects,tasks

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(workspace.router)
app.include_router(projects.router)
app.include_router(tasks.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the API"}