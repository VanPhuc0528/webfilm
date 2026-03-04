import "./MovieCard.css";
import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      className="movie-card"
      onClick={() => navigate(`/film/${movie.id}`)}
    >
      <img src={movie.poster} alt={movie.title} />

      <div className="movie-overlay">
        <h3>{movie.title}</h3>
        <button>Xem ngay</button>
      </div>
    </div>
  );
}
