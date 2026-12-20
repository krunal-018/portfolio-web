<div align="center">

# Krunal Kaklotar · Portfolio

**Personal portfolio for an M.Sc. Digital Technology student focused on AI, ML and Intelligent Systems.**

[![Live site](https://img.shields.io/badge/Live-krunal--018.vercel.app-3b82f6?style=for-the-badge&logo=vercel&logoColor=white&labelColor=0b0d12)](https://krunal-018.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-3b82f6?style=for-the-badge&logo=nextdotjs&logoColor=white&labelColor=0b0d12)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-3b82f6?style=for-the-badge&logo=react&logoColor=white&labelColor=0b0d12)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-3b82f6?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=0b0d12)](https://tailwindcss.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-API-3b82f6?style=for-the-badge&logo=fastapi&logoColor=white&labelColor=0b0d12)](https://fastapi.tiangolo.com/)

### [▶ Visit the live portfolio](https://krunal-018.vercel.app/)

</div>

---

## What's on the site

| Section | Contents |
| --- | --- |
| **Hero** | Headline, availability, quick facts and links to LinkedIn and GitHub |
| **Background** | Short profile and skills grouped by languages, web, AI/ML, and data & hardware |
| **Selected projects** | Cards with highlights, tech tags, live demo and source links, plus a details view for each project |
| **Academic record** | M.Sc. at Ostfalia, B.Sc. at VNSGU and school results |
| **Contact** | Email with a copy button and a form that opens a pre-filled email draft |

Featured projects: [IoT Data Validation & Forecasting System](https://github.com/krunal-018/IOT-Data-Validation-System) · [Niramaya – Health AI](https://github.com/krunal-018/Niramaya-Health-AI-Symptoms-Checker-Project) · [Ro-Ro Ferry Management System](https://github.com/krunal-018/Roro-Ferry-Management-System) · AI-Powered Live Directory (hackathon)

## Tech stack

| Part | Technologies |
| --- | --- |
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide icons |
| **API (optional)** | FastAPI, SQLModel, SQLite, Uvicorn |
| **Hosting** | Vercel for the site; [`render.yaml`](render.yaml) for the API on Render |

The live site is a static Next.js page: its content lives in the `DATA` object in [`frontend/src/app/page.tsx`](frontend/src/app/page.tsx). The FastAPI backend serves the same kind of content as a JSON API and is not required to run the site.

## Run the site locally

Requires Node.js 20+.

```bash
git clone https://github.com/krunal-018/portfolio-web.git
cd portfolio-web/frontend
npm install
npm run dev
```

Open <http://localhost:3000>. Other scripts: `npm run build`, `npm run start`, `npm run lint`.

**To update content**, edit the `DATA` object at the top of `frontend/src/app/page.tsx` (profile, skills, projects with their links, education). Page title and link previews are set in `frontend/src/app/layout.tsx`.

## Run the API (optional)

Requires Python 3.11+. From the repository root:

```bash
python -m venv venv
# Windows: .\venv\Scripts\Activate.ps1   ·   macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python seed.py
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

Interactive docs are at <http://127.0.0.1:8000/docs>.

| Method | Endpoint | Returns |
| --- | --- | --- |
| `GET` | `/api/profile` | Profile details |
| `GET` | `/api/skills` | Skills with categories |
| `GET` | `/api/projects` | Projects |
| `GET` | `/api/experience` | Experience entries |
| `GET` | `/api/education` | Education history |
| `POST` | `/api/contact` | Stores a contact message in SQLite |

## Project structure

```
portfolio-web/
├── frontend/              # Next.js site (deployed to Vercel)
│   ├── public/images/     # Profile photo
│   └── src/app/           # layout.tsx (metadata), page.tsx (content + UI), globals.css
├── backend/               # FastAPI app and SQLModel models
├── seed.py                # Fills the SQLite database with portfolio content
├── requirements.txt       # API dependencies
└── render.yaml            # Render deployment for the API
```

---

<div align="center">

**Krunal Kaklotar** · M.Sc. Digital Technology, Ostfalia University of Applied Sciences

[Portfolio](https://krunal-018.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/krunal-kaklotar/) · [GitHub](https://github.com/krunal-018)

</div>
