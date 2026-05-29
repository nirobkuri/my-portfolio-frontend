# Portfolio Frontend

React + Tailwind CSS frontend for the portfolio backend project.

## Tech Stack
- **React 18** — UI framework
- **React Router v6** — Client-side routing
- **Tailwind CSS** — Styling
- **Axios** — HTTP client for API calls
- **Lucide React** — Icons

## Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, Services, About, Testimonials |
| `/about` | About | Bio, Skills, Experience |
| `/resume` | Resume | Work Experience, Education |
| `/projects` | Projects | Project cards with CRUD (admin) |
| `/services` | Services | All services with pricing |
| `/blog` | Blog | Blog posts with CRUD (admin) |
| `/contact` | Contact | Contact form → sends to backend |
| `/login` | Login | Admin login |
| `/admin` | Admin Dashboard | Stats, Messages, Todos |

## API Endpoints Used

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/login` | POST | Admin login |
| `/api/projects` | GET/POST/PUT/DELETE | Projects CRUD |
| `/api/blogs` | GET/POST/PUT/DELETE | Blogs CRUD |
| `/api/messages` | GET/POST/DELETE | Contact messages |
| `/api/resume` | GET | Download resume URL |
| `/api/search?q=` | GET | Search |
| `/api/todos` | GET/POST/PUT/DELETE | Admin todos (auth required) |

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Set environment variable
Edit `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

### 3. Add your profile image
Place your profile image at:
```
public/profile.png
```

### 4. Start development server
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
```

## Backend Routes Required

Make sure your backend has these API routes (matching your controllers):
```
POST   /api/auth/login
POST   /api/auth/register
GET    /api/projects
POST   /api/projects        (auth)
PUT    /api/projects/:id    (auth)
DELETE /api/projects/:id    (auth)
GET    /api/blogs
POST   /api/blogs           (auth)
PUT    /api/blogs/:id       (auth)
DELETE /api/blogs/:id       (auth)
GET    /api/messages        (auth)
POST   /api/messages
DELETE /api/messages/:id    (auth)
GET    /api/resume
GET    /api/search
GET    /api/todos           (auth)
POST   /api/todos           (auth)
PUT    /api/todos/:id       (auth)
DELETE /api/todos/:id       (auth)
```

## Customization

- **Your Name**: Update in `src/components/layout/Sidebar.jsx` and `src/pages/Home.jsx`
- **Profile image**: Replace `public/profile.png`
- **Contact info**: Update in `src/pages/Contact.jsx`
- **Social links**: Update in `src/components/layout/Sidebar.jsx`
