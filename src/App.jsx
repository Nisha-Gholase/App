import React from "react";
import { Routes, Route, Navigate } from "react-router-dom"
import Navbar from './Components/Navbar'
import Movies from './Pages/Movies'
import MovieDetails from './Pages/MoviesDeatils'
import Likes from './Pages/Likes'
import Comments from './Pages/Comments'

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container my-4">
        <Routes>
          <Route path="/" element={<Movies />} />
          <Route path="/movies/:movieId" element={<MovieDetails />} />
          <Route path="/movies/:movieId/likes" element={<Likes />} />
          <Route path="/movies/:movieId/comments" element={<Comments />} />
          {/* fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}
