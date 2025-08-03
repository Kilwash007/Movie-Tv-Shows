import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

function AddMovie() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
    trailerURL: "", // New field
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMovie = {
      ...formData,
      id: uuidv4(),
      rating: parseFloat(formData.rating),
    };

    const storedMovies = JSON.parse(localStorage.getItem("movies")) || [];
    storedMovies.push(newMovie);
    localStorage.setItem("movies", JSON.stringify(storedMovies));
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add a New Movie</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          type="url"
          name="posterURL"
          placeholder="Poster Image URL"
          value={formData.posterURL}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          type="url"
          name="trailerURL"
          placeholder="YouTube Embed Link"
          value={formData.trailerURL}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          type="number"
          name="rating"
          placeholder="Rating (0–10)"
          value={formData.rating}
          onChange={handleChange}
          required
          min="0"
          max="10"
          step="0.1"
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <button type="submit" style={{ padding: "10px 15px" }}>
          Add Movie
        </button>
      </form>
    </div>
  );
}

export default AddMovie;
