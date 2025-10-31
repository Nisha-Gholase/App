import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import sampleMovies from "../data/sampleMovies";

function commentsKey(id) {
  return `comments_${id}`;
}

export default function Comments() {
  const { movieId } = useParams();
  const movie = sampleMovies.find(m => m.id === movieId);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(commentsKey(movieId));
    setComments(raw ? JSON.parse(raw) : []);
  }, [movieId]);

  const addComment = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const next = [
      { id: Date.now(), text: text.trim(), date: new Date().toISOString() },
      ...comments,
    ];
    setComments(next);
    localStorage.setItem(commentsKey(movieId), JSON.stringify(next));
    setText("");
  };

  if (!movie) return <div className="alert alert-warning">Movie not found.</div>;

  return (
    <div>
      <h4>Comments for: {movie.title}</h4>

      <form onSubmit={addComment} className="mb-3">
        <div className="mb-2">
          <textarea
            className="form-control"
            rows="3"
            placeholder="Write a comment..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div>
          <button className="btn btn-primary me-2" type="submit">Add comment</button>
          <Link to={`/movies/${movieId}`} className="btn btn-outline-secondary">Back</Link>
        </div>
      </form>

      {comments.length === 0 ? (
        <p className="text-muted">No comments yet.</p>
      ) : (
        <ul className="list-group">
          {comments.map(c => (
            <li key={c.id} className="list-group-item">
              <div className="small text-muted">{new Date(c.date).toLocaleString()}</div>
              <div>{c.text}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
