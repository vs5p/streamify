import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import { searchMovies } from "./services/movieService";
import "./App.css";

function App() {

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (query) => {

    if(!query) return;

    try {

      setLoading(true);
      setError(null);

      const results = await searchMovies(query);

      if(results){
        setMovies(results);
      }else{
        setMovies([]);
        setError("No movies found");
      }

    } catch (err) {

      setError("Error fetching movies");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="app">

      <h1 className="title">🎬 Streamify Movie App</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="loading">Loading movies...</p>}

      {error && <p className="error">{error}</p>}

      <MovieList movies={movies} />

    </div>

  );

}

export default App;