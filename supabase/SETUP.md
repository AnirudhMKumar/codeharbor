# Supabase Setup Guide

## 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the database to provision (~2 minutes)

## 2. Run Schema Migration
1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the contents of `supabase/schema.sql`
3. Paste and run it

## 3. Configure GitHub OAuth
1. Go to **Authentication** → **Providers** → **GitHub**
2. Enable the provider
3. Create a GitHub OAuth App:
   - Go to GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
   - **Application name**: CodeHarbor
   - **Homepage URL**: `http://localhost:5173` (dev) or your production URL
   - **Authorization callback URL**: `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`
4. Copy the **Client ID** and **Client Secret** from GitHub
5. Paste them into Supabase's GitHub provider settings

## 4. Set Environment Variables
Copy `.env.example` to `.env` and fill in:
```
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_AUTH_MOCK=false
```

Find your anon key in **Project Settings** → **API** → **Project API keys** → `anon public`

## 5. Verify
```bash
npm run dev
```
Click "Log in with GitHub" — you should be redirected to GitHub for authorization.
