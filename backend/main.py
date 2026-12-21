import os
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Field, Session, SQLModel, select
from typing import List
try:
    from models import Profile, Skill, Project, Experience, Education, ContactMessage, engine, create_db_and_tables
except ImportError:
    from backend.models import Profile, Skill, Project, Experience, Education, ContactMessage, engine, create_db_and_tables
from datetime import datetime

from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Load the database and tables
    create_db_and_tables()
    yield
    # Clean up (if needed)

app = FastAPI(title="Krunal Kaklotar Portfolio API", lifespan=lifespan)

# Only the portfolio site (and local dev) may call the API from a browser.
# Override with a comma-separated ALLOWED_ORIGINS environment variable.
ALLOWED_ORIGINS = os.getenv(
    "ALLOWED_ORIGINS",
    "https://krunal-018.vercel.app,http://localhost:3000,http://127.0.0.1:3000",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in ALLOWED_ORIGINS if o.strip()],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class ContactIn(SQLModel):
    """Validated contact form input (table models skip validation)."""
    name: str = Field(min_length=1, max_length=100)
    email: str = Field(max_length=254, schema_extra={"pattern": r"^[^@\s]+@[^@\s]+\.[^@\s]+$"})
    message: str = Field(min_length=1, max_length=2000)

def get_session():
    with Session(engine) as session:
        yield session

@app.get("/api/profile", response_model=Profile)
def get_profile(session: Session = Depends(get_session)):
    profile = session.exec(select(Profile)).first()
    return profile

@app.get("/api/skills", response_model=List[Skill])
def get_skills(session: Session = Depends(get_session)):
    skills = session.exec(select(Skill)).all()
    return skills

@app.get("/api/projects", response_model=List[Project])
def get_projects(session: Session = Depends(get_session)):
    projects = session.exec(select(Project)).all()
    return projects

@app.get("/api/experience", response_model=List[Experience])
def get_experience(session: Session = Depends(get_session)):
    experience = session.exec(select(Experience)).all()
    return experience

@app.get("/api/education", response_model=List[Education])
def get_education(session: Session = Depends(get_session)):
    education = session.exec(select(Education)).all()
    return education

@app.post("/api/contact")
def post_contact(payload: ContactIn, session: Session = Depends(get_session)):
    message = ContactMessage(**payload.model_dump(), timestamp=datetime.now().isoformat())
    session.add(message)
    session.commit()
    session.refresh(message)
    return {"status": "success", "message_id": message.id}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
