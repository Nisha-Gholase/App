import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    const q = e.target.elements.search.value.trim();
    
    navigate(`/?q=${encodeURIComponent(q)}`);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <span className="fw-bold">Movie<span className="text-primary">Box</span></span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <form className="ms-auto d-flex w-100 w-lg-50" onSubmit={onSearch}>
            <div className="input-group">
              <select className="form-select" style={{ maxWidth: 130 }}>
                <option value="all">All</option>
                <option value="action">Action</option>
                <option value="drama">Drama</option>
                <option value="comedy">Comedy</option>
              </select>
              <input name="search" className="form-control" placeholder="Search movies..." />
              <button className="btn btn-primary" type="submit">Search</button>
            </div>
          </form>

          <ul className="navbar-nav ms-3">
            <li className="nav-item">
              <Link to="/" className="nav-link">All Movies</Link>
            </li>
            <li className="nav-item">
              <Link to="/" className="nav-link">Favorites</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
