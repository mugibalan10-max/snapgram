# 📸 Snapgram

A modern, Instagram-style social media web application built with **React**, **Tailwind CSS**, and **Supabase**.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

---

## ✨ Features

- 🔐 **Authentication** — Sign up and log in with email/password via Supabase Auth
- 📷 **Image Posts** — Upload photos with captions using drag & drop
- ❤️ **Like System** — Double-tap or click to like posts with heart animation
- 💬 **Comments** — Add and view comments on posts
- 👤 **User Profiles** — View profile with posts grid and stats
- 🌙 **Dark Mode** — Toggle between light and dark themes
- ⚡ **Loading Skeletons** — Smooth shimmer loading states
- 📱 **Responsive** — Works beautifully on mobile, tablet, and desktop
- 🎨 **Glassmorphism UI** — Modern glass-card design with gradient accents

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React + Vite | Frontend framework & build tool |
| Tailwind CSS v3 | Utility-first styling |
| Supabase | Auth, Database (PostgreSQL), Storage |
| React Router | Client-side routing |
| Lucide React | Beautiful icon set |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── CommentSection.jsx   # Comment list + input
│   ├── ImageUpload.jsx      # Drag-drop image uploader
│   ├── Layout.jsx           # App shell with navbar
│   ├── LoadingSkeleton.jsx  # Shimmer loading states
│   ├── Navbar.jsx           # Top navigation bar
│   ├── PostCard.jsx         # Post with like/comment
│   ├── PostGrid.jsx         # Profile posts grid
│   ├── ProtectedRoute.jsx   # Auth guard
│   └── ThemeToggle.jsx      # Dark mode toggle
├── context/
│   ├── AuthContext.jsx      # Auth state management
│   └── ThemeContext.jsx     # Theme state management
├── hooks/
│   └── usePosts.js          # Posts CRUD operations
├── pages/
│   ├── CreatePost.jsx       # New post form
│   ├── Home.jsx             # Main feed
│   ├── Login.jsx            # Login page
│   ├── Profile.jsx          # User profile
│   └── Signup.jsx           # Registration page
├── services/
│   └── supabase.js          # Supabase client
├── App.jsx                  # Router + providers
├── index.css                # Tailwind + global styles
└── main.jsx                 # Entry point
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) account (free tier works)

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd mugianti
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase-schema.sql`
3. Copy your project URL and anon key from **Settings > API**

### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Set the framework preset to **Vite**
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Click **Deploy**

> **Build Command:** `npm run build`
> **Output Directory:** `dist`

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and import your repo
3. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Add environment variables in **Site settings > Environment variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy

For SPA routing, create a `public/_redirects` file:
```
/* /index.html 200
```

---

## 📋 Supabase Setup Checklist

- [ ] Create Supabase project
- [ ] Run `supabase-schema.sql` in SQL Editor
- [ ] Create `post-images` storage bucket (the SQL does this automatically)
- [ ] Copy API URL and anon key to `.env`
- [ ] Enable email auth in Authentication > Providers

---

## 📄 License

MIT License — feel free to use this for your own projects.
