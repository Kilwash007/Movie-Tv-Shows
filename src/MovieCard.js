import React from "react";

function MovieCard({ title, posterURL, rating }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        width: "200px",
        borderRadius: "8px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <img
        src={posterURL}
        alt={title}
        style={{ width: "100%", height: "auto", borderRadius: "6px" }}
      />
      <h4 style={{ margin: "10px 0" }}>{title}</h4>
      <p>Rating: ⭐ {rating}</p>
    </div>
  );
}

export default MovieCard;
