import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import sampleMovies from "../data/sampleMovies";

function getStorageKey(id) {
  return `likes_${id}`;
}

export default function Likes() {
  const { movieId } = useParams();
  const movie = sampleMovies.find(m => m.id === movieId);
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    const raw = localStorage.getItem(getStorageKey(movieId));
    setLikes(raw ? Number(raw) : 0);
  }, [movieId]);

  const addLike = () => {
    const newVal = likes + 1;
    setLikes(newVal);
    localStorage.setItem(getStorageKey(movieId), String(newVal));
  };

  if (!movie) return <div className="alert alert-warning">Movie not found.</div>;

  return (
    <div>
      <h4>Likes for: {movie.title}</h4>
      <p className="lead">Total likes: <strong>{likes}</strong></p>
      <button onClick={addLike} className="btn btn-success me-2">Like ❤️</button>
      <Link to={`/movies/${movieId}`} className="btn btn-outline-secondary">Back to details</Link>
    </div>
  );
}
