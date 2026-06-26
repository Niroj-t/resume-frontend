# Resume Analyzer — Frontend

A Next.js + Tailwind CSS + shadcn/ui frontend for the Resume Analyzer API.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure the API URL**
   Create `.env.local` (already included):
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```
   Change the URL if your backend runs on a different port or host.

3. **Run in development**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

4. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## Backend

Make sure the ASP.NET Core backend is running at `http://localhost:5000`.
See `backend_src/README.md` for backend setup instructions.

## Features

- **Sign Up / Sign In** — JWT-based authentication with form validation
- **Upload** — Drag & drop or click-to-upload PDF/DOCX resume + job description textarea
- **Results** — Match score, strengths, matched keywords, missing keywords, improvement suggestions
- **Responsive** — Works on mobile and desktop

## API Endpoints Used

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/signup` | No | Create account |
| POST | `/api/auth/login` | No | Sign in, get JWT |
| GET | `/api/auth/me` | Yes | Get current user |
| POST | `/api/analyze` | Yes | Analyze resume |
| GET | `/api/analysis` | Yes | List past analyses |
| GET | `/api/analysis/{id}` | Yes | Get one result |
