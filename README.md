# 🎬 Movie App (React + TMDB)

A full-featured Movie Search Application built with **React (Vite)** and **TMDB API**. This project demonstrates real-world frontend patterns like routing, API integration, and global state management.

---

## 🚀 Features

* 🔥 Trending movies (homepage)
* 🔍 Search movies by name
* 📄 Movie details page
* ❤️ Add / Remove favorites
* 💾 Favorites saved in localStorage
* 🔁 Client-side routing (React Router)

---

## 🧱 Project Structure

```
movie-app/
│
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── MovieCard.jsx
│   │   └── Loader.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── MovieDetails.jsx
│   │   └── Favorites.jsx
│   │
│   ├── context/
│   │   └── FavoritesContext.jsx
│   │
│   ├── api/
│   │   └── tmdb.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── vite.config.js
```

---

## ⚙️ Installation & Setup

### 1. Create Project

```bash
npm create vite@latest movie-app
cd movie-app
```

### 2. Install Dependencies

```bash
npm install
npm install react-router-dom
```

### 3. Run the App

```bash
npm run dev
```

---

## 🔑 API Setup (TMDB)

1. Go to: [https://www.themoviedb.org/](https://www.themoviedb.org/)
2. Create an account
3. Generate an API key
4. Paste it inside:

```js
// src/api/tmdb.js
const API_KEY = "YOUR_API_KEY";
```

---

## 🧠 How It Works

### 1. Fetch Trending Movies

```js
/trending/movie/day
```

### 2. Search Movies

```js
/search/movie?query=movieName
```

### 3. Movie Details

```js
/movie/{id}
```

---

## 🔄 App Flow

```
Home (Trending)
   ↓
Search Movies
   ↓
Movie Card
   ↓
Movie Details Page
   ↓
Add to Favorites
   ↓
Favorites Page
```

---

## 🧠 Concepts Covered

* React Hooks (`useState`, `useEffect`)
* React Router (multi-page navigation)
* Context API (global state)
* API integration (fetch)
* Conditional rendering (loading, empty states)
* LocalStorage persistence

---

## ⚠️ Important Notes

* API key is used directly in code (not secure for production)
* Do not push real API key to public repositories

---

## 💡 Future Improvements

* 🎨 Better UI (grid layout, cards)
* 📄 Pagination / Infinite scroll
* 🎥 Movie trailers
* 👥 Cast & crew details
* 🌙 Dark mode

---

## 🎯 Learning Outcome

By building this project, you learn how to:

* Build real-world React apps
* Work with external APIs
* Manage global state
* Structure scalable frontend projects

---

## 🏁 Conclusion

This project is a strong intermediate-level React app that demonstrates practical frontend skills and is suitable for portfolio use.

---

## 📄 License

Free to use for learning and personal projects.
