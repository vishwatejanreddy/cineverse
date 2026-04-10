/**
 * MovieController.java — CineVerse Java Backend (Spring Boot)
 *
 * A simple Spring Boot REST API that provides movie data.
 * This simulates what a production Java backend might look like.
 *
 * HOW TO RUN (Option A — Spring Boot):
 *   1. Create a Spring Boot project at https://start.spring.io
 *      - Add dependency: Spring Web
 *   2. Place this file in src/main/java/com/cineverse/
 *   3. Run: mvn spring-boot:run  OR  ./gradlew bootRun
 *   4. API available at: http://localhost:8080/api/movies
 *
 * HOW TO RUN (Option B — standalone compile simulation):
 *   javac MovieController.java
 *   java MovieController
 *
 * NOTE FOR COLLEGE PROJECT:
 *   Show this file to demonstrate Java REST API knowledge.
 *   The Node.js server (server.js) handles actual runtime serving.
 */

// ── For Spring Boot, these imports are used ──
// import org.springframework.boot.SpringApplication;
// import org.springframework.boot.autoconfigure.SpringBootApplication;
// import org.springframework.web.bind.annotation.*;
// import java.util.*;

import java.util.*;

/**
 * Simulated Movie model (POJO / Entity)
 */
class Movie {
    private int    id;
    private String title;
    private double rating;
    private int    year;
    private String poster;
    private List<String> genres;
    private String description;
    private boolean isNew;

    // Constructor
    public Movie(int id, String title, double rating, int year,
                 String poster, List<String> genres, String description, boolean isNew) {
        this.id          = id;
        this.title       = title;
        this.rating      = rating;
        this.year        = year;
        this.poster      = poster;
        this.genres      = genres;
        this.description = description;
        this.isNew       = isNew;
    }

    // Getters
    public int    getId()          { return id; }
    public String getTitle()       { return title; }
    public double getRating()      { return rating; }
    public int    getYear()        { return year; }
    public String getPoster()      { return poster; }
    public List<String> getGenres(){ return genres; }
    public String getDescription() { return description; }
    public boolean isNew()         { return isNew; }

    // For demo print
    @Override
    public String toString() {
        return String.format(
            "Movie{id=%d, title='%s', rating=%.1f, year=%d, genres=%s}",
            id, title, rating, year, genres
        );
    }
}

/**
 * Movie Repository — simulates database access
 * In a real Spring app, this would be a JPA Repository
 */
class MovieRepository {
    private static final List<Movie> movies = new ArrayList<>();

    static {
        // Seed with demo data (mirrors data.json)
        movies.add(new Movie(1,  "Interstellar",             8.6, 2014,
            "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
            Arrays.asList("Sci-Fi", "Drama", "Adventure"),
            "A team of explorers travel through a wormhole in space.", false));

        movies.add(new Movie(2,  "Dune: Part Two",           8.5, 2024,
            "https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
            Arrays.asList("Sci-Fi", "Action"),
            "Paul Atreides unites with the Fremen.", true));

        movies.add(new Movie(3,  "Oppenheimer",              8.4, 2023,
            "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
            Arrays.asList("Drama", "History"),
            "The story of J. Robert Oppenheimer.", false));

        movies.add(new Movie(4,  "The Dark Knight",          9.0, 2008,
            "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
            Arrays.asList("Action", "Thriller"),
            "Batman faces the Joker.", false));

        movies.add(new Movie(5,  "Inception",                8.8, 2010,
            "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
            Arrays.asList("Sci-Fi", "Thriller"),
            "A thief who steals corporate secrets through dreams.", false));

        movies.add(new Movie(6,  "Parasite",                 8.5, 2019,
            "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
            Arrays.asList("Drama", "Thriller"),
            "Greed and class discrimination threaten two families.", false));

        movies.add(new Movie(7,  "The Shawshank Redemption", 9.3, 1994,
            "https://image.tmdb.org/t/p/w500/lyQBXzOQSuE59IsHyhrp0qIiPAz.jpg",
            Arrays.asList("Drama"),
            "Two imprisoned men find redemption.", false));

        movies.add(new Movie(8,  "The Godfather",            9.2, 1972,
            "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLeBHzone8gr.jpg",
            Arrays.asList("Crime", "Drama"),
            "An organized crime dynasty transfers control.", false));
    }

    /** Returns all movies */
    public List<Movie> findAll() {
        return Collections.unmodifiableList(movies);
    }

    /** Returns a movie by ID, or null if not found */
    public Movie findById(int id) {
        return movies.stream()
                     .filter(m -> m.getId() == id)
                     .findFirst()
                     .orElse(null);
    }

    /** Search by title or genre (case-insensitive) */
    public List<Movie> search(String query) {
        String q = query.toLowerCase();
        List<Movie> results = new ArrayList<>();
        for (Movie m : movies) {
            boolean titleMatch = m.getTitle().toLowerCase().contains(q);
            boolean genreMatch = m.getGenres().stream()
                                  .anyMatch(g -> g.toLowerCase().contains(q));
            if (titleMatch || genreMatch) results.add(m);
        }
        return results;
    }

    /** Filter by genre */
    public List<Movie> filterByGenre(String genre) {
        List<Movie> results = new ArrayList<>();
        for (Movie m : movies) {
            if (m.getGenres().contains(genre)) results.add(m);
        }
        return results;
    }

    /** Top rated (sorted descending by rating) */
    public List<Movie> topRated(int limit) {
        List<Movie> sorted = new ArrayList<>(movies);
        sorted.sort((a, b) -> Double.compare(b.getRating(), a.getRating()));
        return sorted.subList(0, Math.min(limit, sorted.size()));
    }
}

/**
 * ════════════════════════════════════════════════
 * Spring Boot Controller (annotated version)
 * ════════════════════════════════════════════════
 *
 * In a real Spring Boot project, add these annotations back:
 *
 * @RestController
 * @RequestMapping("/api")
 * @CrossOrigin(origins = "*")
 */
class MovieController {

    private final MovieRepository repo = new MovieRepository();

    /**
     * GET /api/movies
     * Returns all movies as JSON
     *
     * @GetMapping("/movies")
     */
    public List<Movie> getAllMovies() {
        return repo.findAll();
    }

    /**
     * GET /api/movies/{id}
     * Returns a specific movie
     *
     * @GetMapping("/movies/{id}")
     */
    public Movie getMovieById(/* @PathVariable */ int id) {
        Movie movie = repo.findById(id);
        if (movie == null) {
            // In Spring: throw new ResponseStatusException(HttpStatus.NOT_FOUND)
            System.out.println("Movie not found: " + id);
        }
        return movie;
    }

    /**
     * GET /api/movies/search?q=query
     * Search movies
     *
     * @GetMapping("/movies/search")
     */
    public List<Movie> searchMovies(/* @RequestParam */ String query) {
        return repo.search(query);
    }

    /**
     * GET /api/movies/top-rated
     * Returns top 5 rated movies
     *
     * @GetMapping("/movies/top-rated")
     */
    public List<Movie> getTopRated() {
        return repo.topRated(5);
    }
}

/**
 * ════════════════════════════════════════════════
 * Standalone Demo Main (no Spring needed)
 * Run: javac MovieController.java && java MovieController
 * ════════════════════════════════════════════════
 */
public class MovieController {

    public static void main(String[] args) {
        System.out.println("╔══════════════════════════════════════════╗");
        System.out.println("║    🎬 CineVerse Java Backend Demo        ║");
        System.out.println("╠══════════════════════════════════════════╣");

        MovieRepository repo       = new MovieRepository();
        MovieController controller = new MovieController();

        // Demo: getAllMovies
        System.out.println("\n📋 ALL MOVIES:");
        repo.findAll().forEach(m -> System.out.println("  → " + m));

        // Demo: getMovieById
        System.out.println("\n🔍 FIND BY ID (4):");
        Movie m = repo.findById(4);
        System.out.println("  → " + (m != null ? m : "Not found"));

        // Demo: search
        System.out.println("\n🔎 SEARCH 'drama':");
        repo.search("drama").forEach(mv -> System.out.println("  → " + mv));

        // Demo: topRated
        System.out.println("\n⭐ TOP 3 RATED:");
        repo.topRated(3).forEach(mv -> System.out.println("  → " + mv));

        System.out.println("\n╚══════════════════════════════════════════╝");
        System.out.println("✅ Java backend simulation complete!");
        System.out.println("   For Spring Boot REST API, enable annotations above.");
    }
}
