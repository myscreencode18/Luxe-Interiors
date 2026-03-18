# 🏛️ Luxe Interiors — Full-Stack Interior Design Studio Website

A luxury interior design studio website built with the **MERN stack** (MongoDB, Express, React, Node.js) + **Tailwind CSS** + **Framer Motion**.

---

## ✨ Features

### Public Website
- **Cinematic Hero** — Full-screen image slider with parallax, animated text reveals
- **Projects Portfolio** — Filterable grid (Residential / Commercial / Hospitality / Office)
- **Project Case Study** — Hero parallax, design story, gallery lightbox, before/after slider, materials, testimonial, next/prev navigation
- **About Page** — Designer story, team grid, awards & press
- **Services Page** — Detailed scope, process, timeline & investment per service
- **Design Process** — 5-phase visual walkthrough with FAQ
- **Contact / Inquiry Form** — Full lead capture with property type, budget, timeline

### Premium UI
- ✅ Custom gold cursor with trailing ring (desktop)
- ✅ Lenis smooth scroll
- ✅ Framer Motion page transitions & scroll reveals
- ✅ Image hover zoom effects
- ✅ Parallax hero images
- ✅ Cormorant Garamond display font + DM Sans body
- ✅ Grain texture overlay for luxury feel
- ✅ Mobile-first responsive design

### Admin Dashboard
- 🔐 JWT authentication
- 📁 Project CRUD (create, edit, delete, feature toggle, draft/publish)
- 📤 Image upload (single + multiple)
- 📋 Leads CRM (status management, filtering, expand to view details)
- 📊 Dashboard with stats

---

## 🗂️ Project Structure

```
luxe-interiors/
├── backend/
│   ├── src/
│   │   ├── controllers/     # projectController, leadController, authController
│   │   ├── middleware/       # auth.js (JWT protect)
│   │   ├── models/           # Project, Lead, Service, User
│   │   ├── routes/           # All API routes
│   │   ├── utils/            # seeder.js
│   │   └── server.js
│   ├── uploads/              # Uploaded images stored here
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/       # CustomCursor, SmoothScroll, ScrollToTop, PageTransition
    │   │   ├── home/         # HeroSection, FeaturedProjects, HomeSections
    │   │   └── layout/       # Navbar, Footer, Layout, AdminLayout
    │   ├── context/          # authStore (Zustand)
    │   ├── pages/
    │   │   ├── admin/        # Dashboard, Projects, ProjectForm, Leads, Login
    │   │   ├── HomePage.jsx
    │   │   ├── ProjectsPage.jsx
    │   │   ├── ProjectDetailPage.jsx
    │   │   ├── AboutPage.jsx
    │   │   ├── ServicesPage.jsx
    │   │   ├── ProcessPage.jsx
    │   │   └── ContactPage.jsx
    │   └── utils/            # api.js (axios instance)
    ├── tailwind.config.js
    └── vite.config.js
```

---

## 🚀 Setup & Run

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MONGO_URI and JWT_SECRET
npm install
npm run seed      # Seeds sample projects, services & admin user
npm run dev       # Starts on http://localhost:5000
```

**Default admin credentials after seeding:**
- Email: `admin@luxeinteriors.com`
- Password: `Admin@123`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev       # Starts on http://localhost:5173
```

---

## 🔗 Key Routes

### Public
| Route | Page |
|-------|------|
| `/` | Homepage |
| `/projects` | Portfolio grid |
| `/projects/:slug` | Project case study |
| `/about` | Studio & designer |
| `/services` | Services |
| `/process` | Design process |
| `/contact` | Project inquiry form |

### Admin
| Route | Page |
|-------|------|
| `/admin/login` | Admin login |
| `/admin` | Dashboard |
| `/admin/projects` | Projects list |
| `/admin/projects/new` | New project |
| `/admin/projects/edit/:id` | Edit project |
| `/admin/leads` | Leads CRM |

### API
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/projects` | List projects (filterable) |
| GET | `/api/projects/:slug` | Single project |
| POST | `/api/projects` | Create (auth) |
| PUT | `/api/projects/:id` | Update (auth) |
| DELETE | `/api/projects/:id` | Delete (auth) |
| POST | `/api/leads` | Submit inquiry |
| GET | `/api/leads` | List leads (auth) |
| POST | `/api/auth/login` | Admin login |
| POST | `/api/upload` | Upload image (auth) |

---

## 🎨 Design Tokens

```
Font Display:  Cormorant Garamond (luxury serif)
Font Body:     DM Sans (clean sans-serif)
Gold:          #b8965a
Cream:         #faf8f5 / #f5f0e8 / #ede3d3
Stone Dark:    #1a1714 / #2d2926
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Animations | Framer Motion, Lenis |
| State | Zustand, TanStack Query |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Auth | JWT + bcryptjs |
| Upload | Multer |

---

## 🌐 Deployment

**Backend:** Deploy to Railway, Render, or any Node.js host. Set env vars.
**Frontend:** Deploy to Vercel or Netlify. Set `VITE_API_URL` if using different domain.
**Database:** MongoDB Atlas free tier works perfectly.
