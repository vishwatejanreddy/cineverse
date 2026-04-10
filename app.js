/**
 * app.js — AngularJS Application Logic
 * CineVerse OTT Platform
 *
 * Handles:
 * - Movie data loading (from data.json via HTTP)
 * - Search & category filtering
 * - My List (add/remove)
 * - Modal control (video player & info)
 * - Toast notifications
 */

// ── Define the AngularJS module ──
var app = angular.module('ottApp', []);

// ════════════════════════════════════════════════
// MAIN CONTROLLER
// ════════════════════════════════════════════════
app.controller('MainController', ['$scope', '$http', '$timeout',
function($scope, $http, $timeout) {

  // ── State Variables ──
  $scope.searchQuery    = '';
  $scope.activeCategory = 'All';
  $scope.myList         = [];
  $scope.movieRows      = [];
  $scope.featured       = {};
  $scope.categories     = ['All', 'Action', 'Drama', 'Sci-Fi', 'Thriller', 'Crime', 'Fantasy', 'Adventure'];

  // Modal state
  $scope.videoModalOpen = false;
  $scope.infoModalOpen  = false;
  $scope.currentMovie   = {};

  // Toast state
  $scope.toastVisible   = false;
  $scope.toastMessage   = '';

  // ── Load Data from data.json ──
  $http.get('data.json').then(function(response) {
    var data          = response.data;
    $scope.featured   = data.featured;
    $scope.movieRows  = data.rows;

    // Expose reactFeatured globally so React component can access it
    window.cineVerseReactData = data.reactFeatured;

    // Trigger React render now that data is available
    if (window.renderReactComponents) {
      window.renderReactComponents(data.reactFeatured);
    }

  }, function(error) {
    // If HTTP fails (e.g. opened as file://), use inline fallback data
    console.warn('data.json fetch failed, using fallback data. Run with a server for best results.');
    loadFallbackData();
  });

  // ── Fallback Data (runs without a server) ──
  function loadFallbackData() {
    $scope.featured = {
      id: 1, title: 'Interstellar',
      description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
      poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      backdrop: 'https://image.tmdb.org/t/p/original/pbrkL804Y8agZP9OEBA0FuSahhb.jpg',
      rating: 8.6, year: 2014, genres: ['Sci-Fi', 'Drama', 'Adventure']
    };
    $scope.movieRows = [
      {
        title: '🔥 Trending Now',
        movies: [
          { id:2, title:'Dune: Part Two',   poster:'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg', rating:8.5, year:2024, genres:['Sci-Fi','Action'],  description:'Paul Atreides unites with Chani and the Fremen while on the path of revenge.', isNew:true  },
          { id:3, title:'Oppenheimer',       poster:'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', rating:8.4, year:2023, genres:['Drama','History'],  description:'The story of the atomic bomb\'s development.', isNew:false },
          { id:4, title:'The Dark Knight',   poster:'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', rating:9.0, year:2008, genres:['Action','Thriller'], description:'Batman faces the Joker.', isNew:false },
          { id:5, title:'Inception',         poster:'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg', rating:8.8, year:2010, genres:['Sci-Fi','Thriller'], description:'A thief who steals corporate secrets through dreams.', isNew:false },
          { id:6, title:'Poor Things',       poster:'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXIRbe1F5InZ7B7.jpg', rating:8.0, year:2023, genres:['Fantasy','Drama'],  description:'The incredible tale of Bella Baxter.', isNew:true  },
          { id:7, title:'Mad Max: Fury Road',poster:'https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg', rating:8.1, year:2015, genres:['Action','Sci-Fi'],  description:'Post-apocalyptic rebellion.', isNew:false }
        ]
      },
      {
        title: '⭐ Top Rated',
        movies: [
          { id:8,  title:'The Shawshank Redemption', poster:'https://image.tmdb.org/t/p/w500/lyQBXzOQSuE59IsHyhrp0qIiPAz.jpg', rating:9.3, year:1994, genres:['Drama'],            description:'Two imprisoned men find redemption.', isNew:false },
          { id:9,  title:'The Godfather',             poster:'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLeBHzone8gr.jpg', rating:9.2, year:1972, genres:['Crime','Drama'],     description:'An organized crime dynasty transfers power.', isNew:false },
          { id:10, title:'Pulp Fiction',              poster:'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', rating:8.9, year:1994, genres:['Crime','Thriller'],  description:'Intertwining tales of violence and redemption.', isNew:false },
          { id:11, title:'Parasite',                  poster:'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', rating:8.5, year:2019, genres:['Drama','Thriller'],  description:'Class discrimination threatens two families.', isNew:false },
          { id:12, title:'Whiplash',                  poster:'https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg', rating:8.5, year:2014, genres:['Drama','Music'],      description:'A drummer at a cut-throat conservatory.', isNew:false }
        ]
      }
    ];

    // Fallback react data
    window.cineVerseReactData = [
      { id:101, title:'Killers of the Flower Moon', poster:'https://image.tmdb.org/t/p/w500/dB6SfgALXwxJJAwiEhpVQQ0noRH.jpg', rating:7.5, genre:'Crime / Drama',   year:2023 },
      { id:102, title:'Saltburn',                   poster:'https://image.tmdb.org/t/p/w500/qjhahNLSZ705B5JP92YMEYPocPz.jpg', rating:7.0, genre:'Thriller / Drama', year:2023 },
      { id:103, title:'Past Lives',                 poster:'https://image.tmdb.org/t/p/w500/k3waqVXSnvCZWOFOHdnGmFUFoT6.jpg', rating:7.9, genre:'Romance / Drama',  year:2023 },
      { id:104, title:'Poor Things',                poster:'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXIRbe1F5InZ7B7.jpg', rating:8.0, genre:'Fantasy / Drama',  year:2023 },
      { id:105, title:'Oppenheimer',                poster:'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', rating:8.4, genre:'Drama / History',  year:2023 }
    ];
    if (window.renderReactComponents) {
      window.renderReactComponents(window.cineVerseReactData);
    }
  }

  // ════════════════════════════════════════════════
  // CATEGORY FILTER
  // ════════════════════════════════════════════════
  $scope.setCategory = function(cat) {
    $scope.activeCategory = cat;
  };

  // Returns a filter function for AngularJS's filter pipe
  $scope.categoryFilter = function() {
    return function(movie) {
      if ($scope.activeCategory === 'All') return true;
      return movie.genres && movie.genres.indexOf($scope.activeCategory) !== -1;
    };
  };

  // ════════════════════════════════════════════════
  // SEARCH FILTER (used in ng-repeat)
  // ════════════════════════════════════════════════
  $scope.filteredMovies = function() {
    var query = ($scope.searchQuery || '').toLowerCase().trim();
    if (!query) return [];

    var allMovies = [];
    // Gather movies from all rows
    angular.forEach($scope.movieRows, function(row) {
      angular.forEach(row.movies, function(movie) {
        allMovies.push(movie);
      });
    });
    // Add featured as potential result
    if ($scope.featured && $scope.featured.title) {
      allMovies.push($scope.featured);
    }

    // Filter by title or genre
    return allMovies.filter(function(movie) {
      var titleMatch  = movie.title && movie.title.toLowerCase().indexOf(query) !== -1;
      var genreMatch  = movie.genres && movie.genres.join(' ').toLowerCase().indexOf(query) !== -1;
      return titleMatch || genreMatch;
    });
  };

  // ════════════════════════════════════════════════
  // MY LIST
  // ════════════════════════════════════════════════
  $scope.isInMyList = function(movie) {
    return $scope.myList.some(function(m) { return m.id === movie.id; });
  };

  $scope.addToMyList = function(movie) {
    if ($scope.isInMyList(movie)) {
      // Remove from list
      $scope.myList = $scope.myList.filter(function(m) { return m.id !== movie.id; });
      $scope.showToast('Removed "' + movie.title + '" from My List');
    } else {
      // Add to list
      $scope.myList.push(movie);
      $scope.showToast('Added "' + movie.title + '" to My List ✓');
    }
  };

  // ════════════════════════════════════════════════
  // MODALS
  // ════════════════════════════════════════════════
  $scope.playMovie = function(movie) {
    $scope.currentMovie   = movie;
    $scope.videoModalOpen = true;
    $scope.infoModalOpen  = false;
    document.body.style.overflow = 'hidden';
  };

  $scope.showInfo = function(movie) {
    $scope.currentMovie  = movie;
    $scope.infoModalOpen = true;
    document.body.style.overflow = 'hidden';
  };

  $scope.closeModal = function() {
    $scope.videoModalOpen = false;
    $scope.infoModalOpen  = false;
    document.body.style.overflow = '';
  };

  // ── Keyboard: press Escape to close modal ──
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      $scope.$apply(function() { $scope.closeModal(); });
    }
  });

  // ════════════════════════════════════════════════
  // TOAST NOTIFICATION
  // ════════════════════════════════════════════════
  var toastTimer = null;
  $scope.showToast = function(msg) {
    $scope.toastMessage = msg;
    $scope.toastVisible = true;
    if (toastTimer) $timeout.cancel(toastTimer);
    toastTimer = $timeout(function() {
      $scope.toastVisible = false;
    }, 2800);
  };

}]); // end MainController
