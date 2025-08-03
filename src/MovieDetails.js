import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const storedMovies = localStorage.getItem("movies");
    if (storedMovies) {
      const movies = JSON.parse(storedMovies);
      const foundMovie = movies.find((m) => m.id === id);
      setMovie(foundMovie);
    }
  }, [id]);

  if (!movie) {
    return <p>Loading movie details...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{movie.title}</h2>
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{ width: "300px", borderRadius: "8px" }}
      />
      <p>
        <strong>Description:</strong> {movie.description}
      </p>
      <p>
        <strong>Rating:</strong> ⭐ {movie.rating}
      </p>

      <Link to="/">
        <button style={{ marginTop: "20px" }}>Back to List</button>
      </Link>
    </div>
  );
}

export default MovieDetails;
