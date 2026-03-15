import React from "react";

function MovieCard({ movie }) {

  const poster =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450";

  return (

    <div className="movie-card">

      <img src={poster} alt={movie.Title} />

      <div className="movie-info">

        <h3>{movie.Title}</h3>

        <p>{movie.Year}</p>

      </div>

    </div>

  );

}

export default MovieCard;