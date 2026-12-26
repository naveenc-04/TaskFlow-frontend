# TaskFlow (Frontend)

A task manager built with React, Vite and Tailwind CSS. It uses the [TaskFlow API](https://github.com/naveenc-04/TaskFlow-backend) (Node.js, Express, MongoDB).

**Live demo:** https://task-manager-frontend-nsmx.vercel.app/

> Demo project with no login: anyone can view, edit or delete tasks. Please don't enter personal data.

## Features
- Add, edit and delete tasks with description, priority, status and due date
- Mark tasks done or reopen them
- Filter by status with live counts
- Search by title or description
- Sort by newest, priority or due date
- Overdue tasks highlighted
- Loading and error messages
- Mobile-friendly layout

## Tech stack
React, Vite, Tailwind CSS

## Run locally
Start the [backend](https://github.com/naveenc-04/TaskFlow-backend) first, then:

```bash
git clone https://github.com/naveenc-04/TaskFlow-frontend.git
cd TaskFlow-frontend
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173.

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend URL, for example `http://localhost:5000` |

## Scripts
| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run lint` | Check code with ESLint |

## Deployment (Vercel)
Set `VITE_API_URL` to the backend URL and redeploy after changing it.
