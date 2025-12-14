Mini Instagram Clone (Backend + Frontend)

Structure:
- `backend/` - Express server with LowDB (JSON file) for persistence
- `frontend/` - Vite + React frontend

Quick start (Windows PowerShell):

1) Backend

```powershell
cd c:\Users\PC\Desktop\instaclpone\backend
npm install
npm run dev
```

2) Frontend (in a new terminal)

```powershell
cd c:\Users\PC\Desktop\instaclpone\frontend
npm install
npm run dev
```

Open the frontend at `http://localhost:3000` and the backend API runs at `http://localhost:4000`.

Notes:
- Authentication uses JWT stored in `localStorage` by the frontend.
- Data persists to `backend/db.json`.
- The feed endpoint returns posts from users the logged-in user follows.

If you'd like, I can:
- Add better styles and responsive layout
- Use SQLite or another DB instead of JSON file
- Add per-user like state in feed to show "Liked" indicator
