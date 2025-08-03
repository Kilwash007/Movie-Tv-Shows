import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div style={styles.card}>
      <Link to={`/movie/${movie.id}`} style={styles.link}>
        <img src={movie.posterURL} alt={movie.title} style={styles.image} />
        <div style={styles.info}>
          <h3>{movie.title}</h3>
          <p>Rating: {movie.rating}/10</p>
        </div>
      </Link>
    </div>
  );
}

const styles = {
  card: {
    width: "200px",
    margin: "15px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    borderRadius: "8px",
    overflow: "hidden",
    transition: "transform 0.2s ease-in-out",
  },
  link: {
    textDecoration: "none",
    color: "inherit",
  },
  image: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
  },
  info: {
    padding: "10px",
    backgroundColor: "#fff",
  },
};

export default MovieCard;
