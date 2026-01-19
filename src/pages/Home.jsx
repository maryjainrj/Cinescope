import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import moviesData from "../data/movies.json";

// Trending actors data with full photo URLs (use the exact URLs you already had)
const trendingActors = [
  { id: 1, name: "Timothée Chalamet", photo: "/images/timothee-chalamet-th-annual-academy-awards-held-dolby-theatre-los-angeles-usa-march-timothee-chalamet-310363389.jpg", movies: 12, trending: "+15%" },
  { id: 2, name: "Zendaya", photo: "/images/zendaya-nd-annual-golden-globe-awards-held-beverly-hilton-hotel-beverly-hills-usa-january-zendaya-354894742.jpg", movies: 15, trending: "+22%" },
  { id: 3, name: "Florence Pugh", photo: "/images/florence-pugh-th-annual-academy-awards-held-dolby-theater-hollywood-usa-march-florence-pugh-310490781.jpg", movies: 18, trending: "+25%" },
  { id: 4, name: "Pedro Pascal", photo: "/images/pedro-pascal-los-angeles-ca-february-premiere-great-wall-tcl-chinese-theatre-hollywood-170554635.jpg", movies: 20, trending: "+30%" },
  { id: 5, name: "Anya Taylor-Joy", photo: "/images/anya-taylor-joy-los-angeles-ca-february-model-arriving-saint-laurent-palladium-fashion-show-hollywood-171392895.jpg", movies: 14, trending: "+12%" },
  { id: 6, name: "Margot Robbie", photo: "/images/margot-robbie-los-angeles-usa-december-premiere-bombshell-regency-village-theatre-picture-paul-smith-featureflash-166371722.jpg", movies: 22, trending: "+28%" },
  { id: 7, name: "Ryan Gosling", photo: "/images/ryan-gosling-20401736.jpg", movies: 25, trending: "+16%" },
  { id: 8, name: "Emma Stone", photo: "/images/emma-stone-20401734.jpg", movies: 24, trending: "+19%" },
  { id: 9, name: "Austin Butler", photo: "/images/austin-butler-th-annual-golden-globe-awards-held-beverly-hilton-hotel-beverly-hills-usa-january-austin-butler-272809475.jpg", movies: 10, trending: "+18%" },
  { id: 10, name: "Jenna Ortega", photo: "/images/jenna-ortega-249028153.jpg", movies: 16, trending: "+33%" }
];

function Home() {
  const navigate = useNavigate();
  const [currentHero, setCurrentHero] = useState(0);
  const [hoveredMovie, setHoveredMovie] = useState(null);

  // Top movies
  const top10Movies = [...moviesData].sort((a, b) => b.rating - a.rating).slice(0, 10);
  const otherMovies = [...moviesData].sort((a, b) => b.rating - a.rating).slice(10, 16);
  const heroMovies = top10Movies.slice(0, 3);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroMovies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroMovies.length]);

  const handleMovieClick = (movieId) => navigate(`/movies/${movieId}`);

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } } };
  const itemVariants = { hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.4 } } };
  const heroVariants = { enter: { opacity: 0, x: 100 }, center: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -100 } };

  if (!heroMovies.length) return null;

  return (
    <div className="netflix-home">
      <section className="netflix-hero">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentHero}
            variants={heroVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="hero-slide"
          >
            {/* background image element (keeps styling in CSS) */}
            <img className="hero-bg-img" src={heroMovies[currentHero].poster} alt={heroMovies[currentHero].title} loading="eager" />
            <div className="hero-gradient" />

            <div className="hero-content-netflix">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
                <div className="rank-badge-hero">#{currentHero + 1} in Top 10</div>
                <h1 className="hero-title-netflix">{heroMovies[currentHero].title}</h1>
                <div className="hero-meta">
                  <span className="hero-rating"><i className="fas fa-star" /> {heroMovies[currentHero].rating}/5</span>
                  <span className="hero-year">{heroMovies[currentHero].year}</span>
                  <span className="hero-genre">{heroMovies[currentHero].genre}</span>
                </div>
                <p className="hero-description-netflix">{heroMovies[currentHero].description}</p>
                <div className="hero-buttons">
                  <button className="btn-netflix btn-play" onClick={() => handleMovieClick(heroMovies[currentHero].id)}><i className="fas fa-play" /> Watch Now</button>
                  <button className="btn-netflix btn-info" onClick={() => handleMovieClick(heroMovies[currentHero].id)}><i className="fas fa-info-circle" /> More Info</button>
                </div>
              </motion.div>
            </div>

            <div className="carousel-indicators">
              {heroMovies.map((_, index) => (
                <button key={index} className={`indicator ${index === currentHero ? "active" : ""}`} onClick={() => setCurrentHero(index)} aria-label={`Go to slide ${index + 1}`} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <section className="netflix-row">
        <div className="row-header">
          <h2 className="row-title"><i className="fas fa-fire" /> Top 10 on CineScope This Week</h2>
          {/* Use Link for internal navigation (no empty href) */}
          <Link to="/movies" className="view-all-link">View All <i className="fas fa-chevron-right" /></Link>
        </div>

        <motion.div className="row-container" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
          <div className="row-scroll">
            {top10Movies.map((movie, index) => (
              <motion.div
                key={movie.id}
                className="movie-card-netflix"
                variants={itemVariants}
                onHoverStart={() => setHoveredMovie(movie.id)}
                onHoverEnd={() => setHoveredMovie(null)}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                transition={{ duration: 0.3 }}
                onClick={() => handleMovieClick(movie.id)}
              >
                <div className="card-poster-wrapper">
                  <div className="rank-number-large">{index + 1}</div>
                  <img src={movie.poster} alt={movie.title} className="card-poster-netflix" />
                  <motion.div className="card-overlay" initial={{ opacity: 0 }} animate={{ opacity: hoveredMovie === movie.id ? 1 : 0 }} transition={{ duration: 0.2 }}>
                    <div className="overlay-content">
                      <h4 className="overlay-title">{movie.title}</h4>
                      <div className="overlay-meta">
                        <span className="overlay-rating"><i className="fas fa-star" /> {movie.rating.toFixed(1)}</span>
                        <span className="overlay-year">{movie.year}</span>
                      </div>
                      <p className="overlay-genre">{movie.genre}</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="netflix-row more-movies-section">
        <div className="row-header">
          <h2 className="row-title"><i className="fas fa-film" /> More Great Movies</h2>
          <Link to="/movies" className="view-all-link">Explore All <i className="fas fa-chevron-right" /></Link>
        </div>

        <motion.div className="row-container" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="row-scroll">
            {otherMovies.map((movie) => (
              <motion.div
                key={movie.id}
                className="movie-card-netflix movie-card-bigger"
                variants={itemVariants}
                onHoverStart={() => setHoveredMovie(movie.id)}
                onHoverEnd={() => setHoveredMovie(null)}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                transition={{ duration: 0.3 }}
                onClick={() => handleMovieClick(movie.id)}
              >
                <div className="card-poster-wrapper">
                  <img src={movie.poster} alt={movie.title} className="card-poster-netflix" />
                  <motion.div className="card-overlay" initial={{ opacity: 0 }} animate={{ opacity: hoveredMovie === movie.id ? 1 : 0 }} transition={{ duration: 0.2 }}>
                    <div className="overlay-content">
                      <h4 className="overlay-title">{movie.title}</h4>
                      <div className="overlay-meta">
                        <span className="overlay-rating"><i className="fas fa-star" /> {movie.rating.toFixed(1)}</span>
                        <span className="overlay-year">{movie.year}</span>
                      </div>
                      <p className="overlay-genre">{movie.genre}</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="netflix-row trending-actors-section">
        <div className="row-header">
          <h2 className="row-title"><i className="fas fa-fire" /> Top 10 Trending Actors This Month</h2>
        </div>

        <motion.div className="row-container" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="row-scroll">
            {trendingActors.map((actor, index) => (
              <motion.div key={actor.id} className="actor-card" variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }} transition={{ duration: 0.3 }}>
                <div className="actor-rank">#{index + 1}</div>
                <div className="actor-photo-container">
                  <img src={actor.photo} alt={actor.name} className="actor-photo" />
                  <div className="actor-trending-badge"><i className="fas fa-arrow-up" /> {actor.trending}</div>
                </div>
                <div className="actor-info">
                  <h4 className="actor-name">{actor.name}</h4>
                  <p className="actor-movies"><i className="fas fa-film" /> {actor.movies} Movies</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <motion.section className="final-cta-netflix" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <div className="cta-content-netflix">
          <h2>Ready to Dive Deeper?</h2>
          <p>Browse our complete collection and find your next favorite movie</p>
          <Link to="/movies" className="btn-netflix btn-cta"><i className="fas fa-film" /> Browse All Movies</Link>
        </div>
      </motion.section>
    </div>
  );
}

export default Home;
