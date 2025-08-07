# cineMate

> **A sleek movie recommendation app** powered by the TMDB API.

## 🎬 Live Demo

> *(Add your hosted URL here – e.g. Netlify, Vercel, GitHub Pages)*

## 🚀 Project Overview

cineMate allows users to:

* Browse trending and popular movies.
* Search movies by title.
* View detailed information (rating, overview, release date).
* Explore movies by genre.

Built as a single-page React application, cineMate demonstrates API integration, dynamic routing, and responsive design.

## 🧰 Tech Stack

* **Frontend:** React (Create React App or Vite)
* **Styling:** Tailwind CSS
* **API:** The Movie Database (TMDB) REST API
* **Routing:** React Router DOM
* **State Management:** React Hooks (useState, useEffect)
* **Environment Variables:** `.env` for storing `REACT_APP_TMDB_API_KEY`

## 📂 Project Structure

```
├── public/
│   └── index.html
├── src/
│   ├── assets/             # Images, icons
│   ├── components/         # Reusable UI components (MovieCard, Navbar)
│   ├── pages/              # Page views (Home, SearchResults, MovieDetail)
│   ├── services/           # API wrappers (tmdb.js)
│   ├── App.jsx             # Root component and Router
│   └── index.jsx           # Entry point
└── .env.example            # Template for API keys
```

## 🔥 Key Features

1. **Trending & Popular Movies:** Fetches top movies on load.
2. **Search:** Users can search movies by keywords.
3. **Movie Details:** Click a movie card to see full details.
4. **Genre Filter:** Browse movies by selected genres.
5. **Responsive UI:** Works on mobile, tablet, desktop.

## ⚙️ Installation & Setup

### Prerequisites

* Node.js v14+ and npm/yarn
* TMDB API Key (sign up at [https://www.themoviedb.org](https://www.themoviedb.org))

### Clone & Install

```bash
# Clone repo
git clone https://github.com/Jazz7-Dev/cineMate.git
cd cineMate

# Install dependencies
npm install
# or
yarn install
```

### Configure Environment

```bash
# Copy example env file
cp .env.example .env

# Open .env and set your API key
REACT_APP_TMDB_API_KEY=your_api_key_here
```

### Run Locally

```bash
npm start
# or
yarn start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Contributing

1. Fork the repository
2. Create a branch `feature/YourFeature`
3. Commit your changes `git commit -m 'feat: add YourFeature'`
4. Push branch `git push origin feature/YourFeature`
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.

---

*Built with ❤️ by Devansh (Jazz7-Dev)*
