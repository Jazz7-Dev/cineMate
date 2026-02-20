# CineMate

CineMate is a React + Vite movie app powered by TMDB, now with a quick AI recommendation MVP.

## Features
- Search movies from TMDB
- Browse popular movies
- Filter by genre
- Random movie suggestion
- **AI "What to watch tonight" suggestions using Gemini**

## Environment variables
Create a `.env` file in `cineMate/`:

```env
VITE_TMDB_API_KEY=your_tmdb_key
VITE_GEMINI_API_KEY=your_gemini_key
```

## Run
```bash
npm install
npm run dev
```

## Build & lint
```bash
npm run lint
npm run build
```
