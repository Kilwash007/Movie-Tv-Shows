import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const storedMovies = JSON.parse(localStorage.getItem("movies")) || [];
    const found = storedMovies.find((m) => m.id === id);
    setMovie(found);
  }, [id]);

  if (!movie) {
    return <p>Loading movie details...</p>;
  }

  return (
    <div style={styles.container}>
      <h2>{movie.title}</h2>
      <img src={movie.posterURL} alt={movie.title} style={styles.poster} />
      <p>
        <strong>Description:</strong> {movie.description}
      </p>
      <p>
        <strong>Rating:</strong> ⭐ {movie.rating}/10
      </p>

      {movie.trailerURL && (
        <div style={styles.trailerWrapper}>
          <h3>Trailer</h3>
          <iframe
            width="560"
            height="315"
            src={movie.trailerURL}
            title="YouTube trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}

      <Link to="/">
        <button style={styles.button}>← Back to Home</button>
      </Link>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "700px",
    margin: "0 auto",
  },
  poster: {
    width: "100%",
    maxWidth: "400px",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  trailerWrapper: {
    marginTop: "20px",
  },
  button: {
    marginTop: "30px",
    padding: "10px 15px",
    fontSize: "16px",
  },
};

export default MovieDetails;
