/**
 * reactComponent.js — React Components for CineVerse
 * Uses React 18 (loaded via CDN in index.html)
 * Transpiled in-browser by Babel Standalone
 *
 * Components:
 *  1. Navbar       — Fixed top navigation bar
 *  2. MovieCard    — Single movie card (Featured Picks section)
 *  3. MovieCardsRow — Row of featured picks
 */

// ════════════════════════════════════════════════
// 1. NAVBAR COMPONENT
// ════════════════════════════════════════════════
const Navbar = () => {
  const [scrolled, setScrolled] = React.useState(false);
  const [activeLink, setActiveLink] = React.useState('Home');

  // Change navbar background on scroll
  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Home', 'Movies', 'Series', 'My List', 'New & Hot'];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      {/* Logo */}
      <div className="navbar__logo">CINEVERSE</div>

      {/* Navigation links */}
      <div className="navbar__links">
        {links.map(link => (
          <span
            key={link}
            className={`navbar__link ${activeLink === link ? 'navbar__link--active' : ''}`}
            onClick={() => setActiveLink(link)}
          >
            {link}
          </span>
        ))}
      </div>

      {/* Right side: notification + avatar */}
      <div className="navbar__right">
        <span style={{ color: 'var(--text-muted)', fontSize: '18px', cursor: 'pointer' }}
              title="Notifications">🔔</span>
        <div className="navbar__avatar" title="Profile">U</div>
      </div>
    </nav>
  );
};

// ════════════════════════════════════════════════
// 2. SINGLE MOVIE CARD (React)
// ════════════════════════════════════════════════
const MovieCard = ({ movie, onPlay }) => {
  const [hovered, setHovered] = React.useState(false);
  const [imgError, setImgError] = React.useState(false);

  // Fallback image if poster fails to load
  const fallbackPoster = `https://via.placeholder.com/220x140/12121a/e50914?text=${encodeURIComponent(movie.title)}`;

  return (
    <div
      className="react-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onPlay && onPlay(movie)}
    >
      {/* Movie Poster */}
      <img
        className="react-card__img"
        src={imgError ? fallbackPoster : movie.poster}
        alt={movie.title}
        onError={() => setImgError(true)}
        loading="lazy"
      />

      {/* Play button overlay (shown on hover) */}
      <div className="react-card__play">▶</div>

      {/* Card body */}
      <div className="react-card__body">
        <div className="react-card__title">{movie.title}</div>
        <div className="react-card__meta">
          <span className="react-card__rating">⭐ {movie.rating}</span>
          <span className="react-card__genre">{movie.genre}</span>
        </div>
        <div style={{
          fontSize: '11px', color: 'var(--text-muted)',
          marginTop: '4px'
        }}>
          {movie.year}
        </div>
      </div>

      {/* "Add to List" badge on hover */}
      {hovered && (
        <div style={{
          position: 'absolute', top: '8px', right: '8px',
          background: 'var(--accent)', color: '#fff',
          borderRadius: '50%', width: '26px', height: '26px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '14px', fontWeight: 'bold',
          boxShadow: '0 2px 8px var(--accent-glow)',
          transition: 'all 0.2s ease'
        }}>+</div>
      )}
    </div>
  );
};

// ════════════════════════════════════════════════
// 3. MOVIE CARDS ROW (React)
// ════════════════════════════════════════════════
const MovieCardsRow = ({ movies }) => {
  const [notification, setNotification] = React.useState('');

  const handlePlay = (movie) => {
    // Show a small in-React notification
    setNotification(`Playing: ${movie.title}`);
    setTimeout(() => setNotification(''), 2500);
  };

  if (!movies || movies.length === 0) {
    return (
      <div style={{ padding: '20px 60px', color: 'var(--text-muted)' }}>
        Loading featured picks...
      </div>
    );
  }

  return (
    <div>
      {/* React-internal notification */}
      {notification && (
        <div style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border)',
          borderLeft: '3px solid #63b3ed',
          padding: '8px 20px', margin: '0 60px 12px',
          borderRadius: '6px', fontSize: '13px',
          color: '#63b3ed', display: 'inline-block'
        }}>
          ⚛ React: {notification}
        </div>
      )}

      {/* Cards row */}
      <div className="react-cards-row">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} onPlay={handlePlay} />
        ))}
      </div>
    </div>
  );
};

// ════════════════════════════════════════════════
// MOUNT REACT COMPONENTS
// ════════════════════════════════════════════════

// Mount the Navbar
const navbarRoot = ReactDOM.createRoot(document.getElementById('react-navbar'));
navbarRoot.render(<Navbar />);

// Mount MovieCards row — data comes from AngularJS after JSON load
// We expose a global function that AngularJS will call once data is ready
window.renderReactComponents = function(movies) {
  const cardsRoot = ReactDOM.createRoot(document.getElementById('react-movie-cards'));
  cardsRoot.render(<MovieCardsRow movies={movies} />);
};

// If data was already loaded before this script ran (unlikely but safe)
if (window.cineVerseReactData) {
  window.renderReactComponents(window.cineVerseReactData);
}
