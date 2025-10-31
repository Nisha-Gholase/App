import React from "react";
import { useParams, Link } from "react-router-dom";
import sampleMovies from "../data/sampleMovies";

export default function MovieDetails() {
  const { movieId } = useParams();
  const movie = sampleMovies.find(m => m.id === movieId);
  if (!movie) return <div className="alert alert-warning">Movie not found.</div>;

  return (
    <div className="row">
      <div className="col-12 col-md-4">
        <img src={movie.poster} alt={movie.title} className="img-fluid rounded" />
      </div>
      <div className="col-12 col-md-8">
        <h2>{movie.title} <small className="text-muted">({movie.year})</small></h2>
        <p className="text-muted">{movie.genre}</p>
        <p>{movie.summary}</p>

        <div className="d-flex gap-2">
          <Link className="btn btn-primary" to={`/movies/${movie.id}/likes`}>View Likes</Link>
          <Link className="btn btn-outline-primary" to={`/movies/${movie.id}/comments`}>View Comments</Link>
        </div>
      </div>
    </div>
  );
}
