# 🎬 CineVault – Movie Watchlist & Review Management System

CineVault is a full-stack web application designed to help users organize their personal movie collections, manage watchlists, track watched movies, rate films, and write reviews in one place.

The application provides a clean and user-friendly interface with movie management features and an interactive dashboard.

## ✨ Features

- **Movie Management** – Add, view, update, and delete movies.
- **Watchlist Management** – Organize movies using PLANNED, WATCHING, and WATCHED statuses.
- **Movie Ratings & Reviews** – Rate movies from 1 to 10 and write personal reviews.
- **Favorites** – Mark and manage favorite movies.
- **Search Movies** – Search movies by title.
- **Genre Filtering** – Filter movies by genre.
- **Advanced Filtering** – Filter movies by release year, status, and rating.
- **Dashboard** – View an overview of the movie collection.
- **Statistics** – Explore collection statistics, average ratings, genre distribution, and total watch time.

## 🛠️ Technologies Used

### Frontend
- React
- Vite
- Tailwind CSS
- JavaScript
- Axios
- React Router
- Lucide React
- Recharts

### Backend
- Node.js
- Express.js
- REST API
- JSON File Storage

## 📁 Project Structure

```text
CineVault/
│
├── backend/
│   ├── data/
│   │   └── movies.json
│   ├── src/
│   │   ├── server.js
│   │   └── utils/
│   │       └── movieStorage.js
│   └── package.json
│
├── frontend/
│   └── frontend/
│       ├── public/
│       ├── src/
│       │   ├── assets/
│       │   ├── components/
│       │   ├── context/
│       │   ├── hooks/
│       │   ├── pages/
│       │   ├── services/
│       │   └── utils/
│       ├── .env.example
│       └── package.json
│
└── .gitignore
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/lakeesha105/CineVault-Movie-Watchlist-Review-Management.git
```

```bash
cd CineVault-Movie-Watchlist-Review-Management
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Start the backend server:

```bash
npm run dev
```

The backend API will run at:

```text
http://localhost:5001
```

### 3. Setup the Frontend

Open another terminal from the project root directory.

```bash
cd frontend/frontend
npm install
```

Create a `.env` file using `.env.example` and configure:

```env
VITE_API_BASE_URL=http://localhost:5001
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/movies` | Retrieve all movies |
| GET | `/api/movies/:id` | Retrieve a movie by ID |
| POST | `/api/movies` | Add a new movie |
| PUT | `/api/movies/:id` | Update a movie |
| DELETE | `/api/movies/:id` | Delete a movie |
| GET | `/api/statistics` | Retrieve collection statistics |

 📊 Movie Statuses

- **PLANNED** – Movies added to the watchlist.
- **WATCHING** – Movies currently being watched.
- **WATCHED** – Movies that have been completed.
💡 Project Purpose

CineVault was developed as a full-stack web development project to demonstrate practical skills in frontend development, backend API development, CRUD operations, state management, data persistence, and responsive user interface design.

👩‍💻 Developer


GitHub: [@lakeesha105](https://github.com/lakeesha105)

Project Repository: [CineVault – Movie Watchlist & Review Management](https://github.com/lakeesha105/CineVault-Movie-Watchlist-Review-Management)

---
