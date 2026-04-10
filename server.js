/**
 * server.js — CineVerse Node.js Backend
 *
 * A lightweight Express server that:
 * - Serves the static frontend files
 * - Provides a REST API for movie data
 * - Supports CORS for frontend development
 *
 * HOW TO RUN:
 *   1. Install dependencies:  npm install express cors
 *   2. Start the server:      node server.js
 *   3. Open in browser:       http://localhost:3000
 */

const express = require('express');
const cors    = require('cors');
const path    = require('path');
const fs      = require('fs');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──
app.use(cors());                         // Allow cross-origin requests
app.use(express.json());                 // Parse JSON request bodies
app.use(express.static(__dirname));      // Serve static files (HTML, CSS, JS)

// ── In-memory "database" (loaded from data.json) ──
let moviesDB = null;

function loadData() {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'data.json'), 'utf8');
    moviesDB = JSON.parse(raw);
    console.log('✅ Movie data loaded from data.json');
  } catch (err) {
    console.error('❌ Could not load data.json:', err.message);
    moviesDB = { featured: {}, rows: [], reactFeatured: [] };
  }
}
loadData();

// ════════════════════════════════════════════════
// API ROUTES
// ════════════════════════════════════════════════

/**
 * GET /api/movies
 * Returns all movie data (featured + rows)
 */
app.get('/api/movies', (req, res) => {
  console.log('[API] GET /api/movies');
  res.json({
    success: true,
    data: moviesDB,
    message: 'Movie data fetched successfully'
  });
});

/**
 * GET /api/movies/trending
 * Returns only the trending row
 */
app.get('/api/movies/trending', (req, res) => {
  const trending = moviesDB.rows.find(row => row.title.includes('Trending'));
  res.json({
    success: true,
    data: trending ? trending.movies : [],
    count: trending ? trending.movies.length : 0
  });
});

/**
 * GET /api/movies/search?q=query
 * Search movies by title or genre
 */
app.get('/api/movies/search', (req, res) => {
  const query = (req.query.q || '').toLowerCase().trim();

  if (!query) {
    return res.status(400).json({ success: false, message: 'Query parameter ?q= required' });
  }

  // Collect all movies from all rows
  const allMovies = [];
  moviesDB.rows.forEach(row => {
    row.movies.forEach(movie => allMovies.push(movie));
  });

  // Filter by title or genres
  const results = allMovies.filter(movie => {
    const titleMatch = movie.title.toLowerCase().includes(query);
    const genreMatch = (movie.genres || []).join(' ').toLowerCase().includes(query);
    return titleMatch || genreMatch;
  });

  console.log(`[API] Search: "${query}" → ${results.length} results`);
  res.json({ success: true, query, results, count: results.length });
});

/**
 * GET /api/movies/:id
 * Get a specific movie by ID
 */
app.get('/api/movies/:id', (req, res) => {
  const id = parseInt(req.params.id);

  // Search in all rows
  let found = null;
  moviesDB.rows.forEach(row => {
    const movie = row.movies.find(m => m.id === id);
    if (movie) found = movie;
  });

  if (!found) {
    return res.status(404).json({ success: false, message: `Movie with id ${id} not found` });
  }
  res.json({ success: true, data: found });
});

/**
 * GET /api/categories
 * Returns available categories/genres
 */
app.get('/api/categories', (req, res) => {
  const genreSet = new Set();
  moviesDB.rows.forEach(row => {
    row.movies.forEach(movie => {
      (movie.genres || []).forEach(g => genreSet.add(g));
    });
  });
  res.json({ success: true, categories: ['All', ...Array.from(genreSet).sort()] });
});

/**
 * GET /api/featured
 * Returns the hero featured movie
 */
app.get('/api/featured', (req, res) => {
  res.json({ success: true, data: moviesDB.featured });
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'CineVerse Node.js Backend',
    port: PORT,
    timestamp: new Date().toISOString(),
    moviesLoaded: moviesDB.rows.reduce((acc, r) => acc + r.movies.length, 0)
  });
});

// ── Serve index.html for all other routes (SPA fallback) ──
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ── Start Server ──
app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════╗');
  console.log('║       🎬 CineVerse Server            ║');
  console.log(`║    http://localhost:${PORT}             ║`);
  console.log('╠══════════════════════════════════════╣');
  console.log('║  API Endpoints:                      ║');
  console.log('║  GET /api/movies          (all data) ║');
  console.log('║  GET /api/movies/trending            ║');
  console.log('║  GET /api/movies/search?q=           ║');
  console.log('║  GET /api/movies/:id                 ║');
  console.log('║  GET /api/categories                 ║');
  console.log('║  GET /api/featured                   ║');
  console.log('║  GET /api/health                     ║');
  console.log('╚══════════════════════════════════════╝');
  console.log('');
});
