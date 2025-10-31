import React from "react";
import { Link, useLocation } from "react-router-dom";
import sampleMovies from "../data/sampleMovies";

export default function Movies() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const q = (params.get("q") || "").toLowerCase();

  const filtered = sampleMovies.filter(m => {
    if (!q) return true;
    return (
      m.title.toLowerCase().includes(q) ||
      m.genre.toLowerCase().includes(q) ||
      String(m.year).includes(q)
    );
  });

  return (
    <>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="mb-0">Movies</h3>
        <small className="text-muted">{filtered.length} results</small>
      </div>

      <div className="row g-3">
        {filtered.map((m) => (
          <div className="col-12 col-sm-6 col-md-4" key={m.id}>
            <div className="card movie-card h-100">
              <img src={m.poster} className="card-img-top" alt={m.title} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{m.title} <small className="text-muted">({m.year})</small></h5>
                <p className="card-text text-muted small">{m.genre} — {m.summary}</p>
                <div className="mt-auto d-flex gap-2">
                  <Link to={`/movies/${m.id}`} className="btn btn-outline-primary btn-sm">Details</Link>
                  <Link to={`/movies/${m.id}/likes`} className="btn btn-outline-success btn-sm">Likes</Link>
                  <Link to={`/movies/${m.id}/comments`} className="btn btn-outline-secondary btn-sm">Comments</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
