# Ostale AI Content Summarizer

A production-ready AI-powered summarization SaaS built with React, Node, Express, MongoDB Atlas, Tailwind, JWT auth, Multer, OCR, and OpenAI.

## Features
- Email/password registration and login
- Upload PDF / DOCX / TXT / image files
- OCR extraction for image uploads
- URL text extraction and summarization
- AI-generated short, detailed, and bullet summaries
- Summary history saved per user in MongoDB
- Search, edit, delete summaries
- Dashboard analytics and usage insights
- Responsive SaaS UI built with Tailwind CSS
- Secure backend design with Helmet, rate limiting, validation, bcrypt, JWT

## Project Structure
- `backend/` - Express API, MongoDB models, auth, summarization logic
- `frontend/` - Vite React app with dashboard, auth, uploads, analytics

## Getting Started

### 1. Clone or open repository

```bash
cd ostale
```

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `.env` with your values:
- `MONGO_URI`
- `JWT_SECRET`
- `OPENAI_API_KEY`
- `CLIENT_URL`
- `PORT`

### 3. Frontend setup

```bash
cd ../frontend
npm install
```

Copy environment variables:
- `VITE_API_URL=http://localhost:5000/api`

### 4. Run locally

```bash
cd backend
npm run dev
```

```bash
cd ../frontend
npm run dev
```

### 5. Production Build

```bash
cd frontend
npm run build
```

## Vercel Deployment
This repository can be deployed as two separate Vercel projects:
- `frontend/` as a static React app
- `backend/` as a Node.js API

Use `frontend/vercel.json` and `backend/vercel.json` for build settings.

### Required environment variables on Vercel
- `MONGO_URI`
- `JWT_SECRET`
- `OPENAI_API_KEY`
- `CLIENT_URL`
- `VITE_API_URL` (frontend project)

## Security Notes
- API keys and secrets are stored only in backend environment variables
- Backend uses Helmet, rate limiting, input validation, bcrypt hashing, and JWT authentication
- Frontend never stores OpenAI keys

## License
MIT
