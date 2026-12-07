# Movie Explorer

## Markdown Created with the assistance of Microsoft Copilot

## Project Description

Movie Explorer is a React Single Page Application (SPA) that allows users to discover and explore movies using data from The Movie Database (TMDB) API. Users can browse trending movies, search for specific titles, view detailed movie information, save favorite movies, maintain a personal watchlist, and customize the application's visual theme.

The application was developed as part of a React SPA project and demonstrates API integration, client-side routing, protected routes, authentication state management, local storage persistence, responsive design, automated testing, and React Context usage.

---

## Project Purpose

Movie fans often need to visit multiple websites to find movie ratings, details, cast information, and recommendations. Movie Explorer simplifies this process by providing a single application where users can:

- Search for movies
- Browse trending titles
- View detailed movie information
- Save favorites
- Maintain a watchlist
- Filter movies by genre
- Customize the application theme

---

## Technologies Used

### Front-End

- React
- React Router DOM
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

### State Management

- Movie Context
- Theme Context
- Auth Context
- React Hooks
  - useState
  - useEffect
  - useContext
  - useParams
  - useSearchParams

### Authentication

- React Context API
- Protected Routes
- localStorage Persistence

### External API

- The Movie Database (TMDB) API

### Deployment

- Vercel

---

## Features

### Home Page

- Displays trending movies
- Genre filtering
- Responsive movie grid

### Search

- Search movies by title
- Dedicated search results page

### Movie Details

- Dynamic routing using `/movie/:id`
- Movie poster
- Overview
- Rating
- Release date
- Genres
- Cast information

### Favorites

- Add movies to Favorites
- Remove movies from Favorites
- Local storage persistence

### Watchlist

- Add movies to Watchlist
- Remove movies from Watchlist
- Local storage persistence

### User Profile

- Favorite movie statistics
- Watchlist statistics
- Theme preference controls

### Theme Support

- Dark Mode
- Light Mode
- Theme persistence using localStorage

### Authentication

- Login page with form validation
- Authentication state management using React Context API
- Protected routes for Favorites, Watchlist, and Profile pages
- Persistent login state using localStorage
- Logout functionality with authentication cleanup
---

## Available Routes

| Route | Description |
|---------|-------------|
| `/` | Home page displaying trending movies |
| `/search?q=movie` | Search results page |
| `/movie/:id` | Movie details page |
| `/favorites` | Protected Favorites page |
| `/watchlist` | Protected watchlist page |
| `/profile` | Protected profile and settings page |
| `/login` |	User login page |

---

## Setup and Installation

### Clone the Repository

```bash
git clone https://github.com/JacobCogdell/MovieExplorer.git
cd movie-explorer
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variable

Create a `.env` file in the project root:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## API Documentation

### API Provider

The Movie Database (TMDB)

### Base URL

https://api.themoviedb.org/3

### Endpoints Used

#### Trending Movies

```http
GET /trending/movie/week
```

#### Search Movies

```http
GET /search/movie
```

#### Movie Details

```http
GET /movie/{id}
```

#### Movie Credits

```http
GET /movie/{id}/credits
```

### Authentication

TMDB requires a valid API key which is stored as:

```env
VITE_TMDB_API_KEY
```

---

## Dependencies

```json
{
  "react": "...",
  "react-dom": "...",
  "react-router-dom": "..."
}
```

See `package.json` for the complete dependency list.

---
## Testing

Movie Explorer includes automated unit testing using:

- Vitest
- React Testing Library
- Jest DOM
- User Event

### Test Coverage

The test suite includes validation of:

- Component rendering
- Search functionality
- React Router navigation
- Authentication state management
- Context API functionality
- Theme switching
- Movie watchlist functionality
- API integration and error handling

### Running Tests

```bash
npm run test
```

### Current Test Results

- 8 test files
- 14 passing tests

## Deployment

### Deployment URL

```text
https://movie-explorer-pi-nine.vercel.app/
```

### Deployment Process

1. Push code to GitHub.
2. Connect repository to Vercel.
3. Configure environment variable:

```env
VITE_TMDB_API_KEY
```

4. Deploy the project.

---

## Screenshots

### Home Page

![alt text](image.png)

### Movie Details Page

![alt text](image-1.png)

### Favorites Page

![alt text](image-2.png)

### Profile Page

![alt text](image-3.png)

### Light Mode

![alt text](image-4.png)

---

## Known Issues

- Search results, Movie Images, and cast information are dependent on TMDB API availability.
- Current authentication is implemented as a front-end demonstration using React Context and localStorage rather than a production backend authentication service.
---

## Future Enhancements

Potential future improvements include:

- Delete Your Watchlist / Favorites
- Improvements to Small Form Factor layout
- Full JWT authentication with backend services
- Movie reviews and ratings
- Recently viewed movies section
- Streaming service availability
- Friend recommendations
- Personalized movie recommendations
- Backend database integration
- Full-stack implementation using Node.js, Express, and MongoDB

---

## Author

Jacob Cogdell

React Single Page Application Project