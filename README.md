# 🎬 CineVerse — OTT Streaming Platform

> A Netflix/Amazon Prime-inspired streaming platform built for college project demonstration.
> Features a dark cinematic UI with multiple technologies integrated into just **8 files**.

---

## 📸 Preview

```
┌─────────────────────────────────────────────┐
│  CINEVERSE         Home Movies Series        │
├─────────────────────────────────────────────┤
│                                              │
│  ● STREAMING NOW                            │
│  INTERSTELLAR                               │
│  ⭐ 8.6  2014  Sci-Fi  Drama               │
│  [▶ Play Now]  [+ My List]  [ℹ More Info]  │
│                                              │
├─────────────────────────────────────────────┤
│  [🔍 Search...]  [All][Action][Drama]...    │
├─────────────────────────────────────────────┤
│  🔥 Trending Now                            │
│  [Card][Card][Card][Card][Card] →           │
│  ⭐ Top Rated                               │
│  [Card][Card][Card][Card][Card] →           │
│  ⚛ Featured Picks (React)                  │
│  [Card][Card][Card][Card][Card] →           │
└─────────────────────────────────────────────┘
```

---

## 🗂 File Structure (8 Files Total)

```
cineverse/
├── index.html          ← Main UI (AngularJS + React root mounts)
├── style.css           ← All styling (dark theme, animations)
├── app.js              ← AngularJS logic (data, search, filter, modals)
├── reactComponent.js   ← React Navbar + Movie Cards components
├── server.js           ← Node.js Express REST API backend
├── MovieController.java← Java Spring Boot backend example
├── data.json           ← Movie database (20+ movies)
└── README.md           ← This file
```

---

## 💻 Technologies Used

| Technology | Purpose | Where |
|------------|---------|--------|
| **HTML5**  | Page structure, semantic layout | `index.html` |
| **CSS3**   | Dark theme, animations, responsive | `style.css` |
| **JavaScript** | DOM manipulation, event handling | Inline + `app.js` |
| **AngularJS 1.8** | Data binding, search filter, My List | `app.js` |
| **React 18** | Navbar component, Featured Cards | `reactComponent.js` |
| **Node.js + Express** | REST API, static file serving | `server.js` |
| **Java (Spring Boot)** | Backend simulation, REST endpoint | `MovieController.java` |

---

## 🚀 How to Run

### Option 1: Simplest (no server)
```bash
# Just open the HTML file in a browser
open index.html
```
> ⚠️ Some browsers block local JSON fetch. Use Chrome with `--allow-file-access-from-files` or use Option 2.

### Option 2: With Node.js Server (Recommended)
```bash
# Install dependencies
npm install express cors

# Start the server
node server.js

# Open in browser
http://localhost:3000
```

### Option 3: Java Backend Demo
```bash
# Compile and run the Java demo
javac MovieController.java
java MovieController
```

---

## ✨ Features

### 🎬 UI / Frontend
- [x] **Hero Banner** — Auto-displays featured movie with backdrop
- [x] **Movie Rows** — Trending, Top Rated, Drama, Action rows
- [x] **Horizontal Scroll** — Smooth card scrolling per row
- [x] **Hover Effects** — Cards scale + show overlay on hover
- [x] **Video Player Modal** — Animated demo player
- [x] **Info Modal** — Full movie details with backdrop

### 🔍 Search & Filter
- [x] **Live Search** — AngularJS `ng-model` + filter function
- [x] **Category Pills** — Filter by genre (All/Action/Drama/Sci-Fi...)
- [x] **Result Count** — Shows number of search results

### ❤️ My List
- [x] **Add/Remove** — Click `+` on any card to add
- [x] **Persistent Row** — "My List" section appears when items added
- [x] **Toast Notifications** — Confirmation messages

### ⚛ React Integration
- [x] **React Navbar** — Scroll-aware navbar with active link state
- [x] **React Movie Cards** — Featured Picks section in React
- [x] **Both coexist** — AngularJS + React on the same page

---

## 🌐 API Endpoints (Node.js)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/movies` | All movie data |
| GET | `/api/movies/trending` | Trending movies |
| GET | `/api/movies/search?q=` | Search by title/genre |
| GET | `/api/movies/:id` | Single movie by ID |
| GET | `/api/categories` | Available genres |
| GET | `/api/featured` | Hero featured movie |
| GET | `/api/health` | Server health check |

---

## 🎨 Design Choices

- **Dark Theme** — `#0a0a0f` base, Netflix-red accent (`#e50914`)
- **Typography** — Bebas Neue (display) + DM Sans (body)
- **Animations** — CSS keyframes for hero, pulse, progress bar
- **Responsive** — Mobile-friendly with media queries
- **Grid Layout** — CSS Grid for search results, Flexbox for rows

---

## 🏗 Architecture Diagram

```
┌──────────────────────────────────────────────┐
│                  Browser                     │
│  ┌─────────────┐    ┌─────────────────────┐ │
│  │  AngularJS  │    │       React         │ │
│  │  - Search   │    │  - Navbar           │ │
│  │  - Filter   │    │  - Movie Cards      │ │
│  │  - My List  │    │  - Hover effects    │ │
│  │  - Modals   │    │                     │ │
│  └──────┬──────┘    └──────────┬──────────┘ │
│         └──────────┬───────────┘             │
│                    │                          │
│            index.html + style.css             │
└────────────────────┼─────────────────────────┘
                     │ HTTP
          ┌──────────▼──────────┐
          │   Node.js (server.js)│
          │   Express REST API   │
          │   Serves data.json   │
          └──────────┬──────────┘
                     │ (parallel backend)
          ┌──────────▼──────────┐
          │  Java Spring Boot   │
          │  MovieController    │
          │  (demo/reference)   │
          └─────────────────────┘
```

---

## 👨‍💻 College Project Notes

This project demonstrates knowledge of:
1. **Full-Stack Development** — Frontend + Backend
2. **Multiple Frameworks** — AngularJS & React coexisting
3. **REST API Design** — Node.js + Java endpoints
4. **UI/UX Design** — Professional dark theme
5. **Data Binding** — AngularJS two-way binding
6. **Component Architecture** — React functional components + hooks
7. **OOP in Java** — Classes, inheritance, repository pattern

---

*CineVerse — Stream Everything. Miss Nothing.*
*Built as a college demonstration project | 2024*
