import React, { useState, useEffect } from "react";
import MovieCard from "./MovieCard";
import Filter from "./Filter";
import { Link } from "react-router-dom";

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("movies")) || [];
    setMovies(stored);
  }, []);

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(titleFilter.toLowerCase());
    const matchesRating = ratingFilter
      ? movie.rating >= parseFloat(ratingFilter)
      : true;
    return matchesTitle && matchesRating;
  });

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>🎬 My Movie Collection</h1>
      <Filter
        titleFilter={titleFilter}
        ratingFilter={ratingFilter}
        onTitleChange={setTitleFilter}
        onRatingChange={setRatingFilter}
      />
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          padding: "20px",
        }}
      >
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        ) : (
          <p>No movies match your filters.</p>
        )}
      </div>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <Link to="/add">
          <button style={{ padding: "10px 15px", marginTop: "20px" }}>
            ➕ Add Movie
          </button>
        </Link>
      </div>
    </div>
  );
}

export default MovieList;
