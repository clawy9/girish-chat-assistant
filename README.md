# Girish Portfolio Assistant - Backend API

Secure backend for the Girish Portfolio AI Assistant. The API key is stored server-side and never exposed to the frontend.

## API Endpoint

**POST `/api/chat`**
```json
{ "question": "What is Girish's experience with AI?" }
```
Response:
```json
{ "answer": "Girish has 15+ years of..." }
```

## Deploy to Railway (Recommended)

1. **Install Railway CLI** and login:
   ```bash
   npm install -g @railway/cli
   railway login
   ```

2. **Initialize project** (from the repo root):
   ```bash
   railway init
   # Choose: Empty Service, Production environment
   # Name: girish-portfolio-api
   ```

3. **Set environment variable** (GROQ API key):
   ```bash
   railway variables set GROQ_API_KEY=your_groq_api_key
   ```
   Get a free key at: https://console.groq.com

4. **Deploy**:
   ```bash
   railway up
   ```

5. **Get your backend URL**:
   ```bash
   railway domain
   # e.g., https://girish-portfolio-api.up.railway.app
   ```

6. **Update frontend** `index.html` - set `BACKEND_URL` to your railway domain.

## Deploy via GitHub Actions (CI/CD)

1. Add `RAILWAY_TOKEN` to GitHub repo Secrets (get from railway.app → Account Settings → Tokens)
2. Push to main branch - deployment happens automatically

## Deploy to Vercel (Alternative)

1. Set `GROQ_API_KEY` in Vercel dashboard (Project → Settings → Environment Variables)
2. `vercel deploy --prod`
3. Update frontend `BACKEND_URL`

## Local Development

```bash
bun install
GROQ_API_KEY=your_key bun run server.ts
```

## Frontend

The static `index.html` (frontend) should be deployed separately to any static host (Netlify, Vercel, GitHub Pages, etc.) and configured to call your backend URL.

See `api/chat.ts` for the Vercel serverless function version.
