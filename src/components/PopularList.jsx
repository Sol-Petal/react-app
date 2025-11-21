import React, { useState, useEffect } from "react";
import "./PopularList.css";
import MovieCard from "./MovieCard";

const PopularList = () => {
  const fetchMovies = async () => {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/popular?api_key=38678a2836ba4c26649f7fcc0532f4c8"
    );

    const data = await response.json();

    console.log(data);

    setMovies(data.results);
  };

  // state variable
  // doing the thing after we fetch data
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    // this is our custom function! It gets the movies from TMDB for us :3
    fetchMovies();
  });

  //
  return (
    <div className="popular_grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default PopularList;
