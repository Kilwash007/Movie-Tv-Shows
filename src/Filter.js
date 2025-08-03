import React from "react";

function Filter({ titleFilter, ratingFilter, onTitleChange, onRatingChange }) {
  return (
    <div
      style={{
        padding: "20px",
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
      }}
    >
      <input
        type="text"
        placeholder="Search by title..."
        value={titleFilter}
        onChange={(e) => onTitleChange(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />
      <input
        type="number"
        placeholder="Minimum rating"
        value={ratingFilter}
        onChange={(e) => onRatingChange(e.target.value)}
        min="0"
        max="10"
        step="0.1"
        style={{ padding: "8px", width: "150px" }}
      />
    </div>
  );
}

export default Filter;
