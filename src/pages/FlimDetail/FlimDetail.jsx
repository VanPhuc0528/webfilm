import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "./FlimDetail.css";
import poster1 from "../../assets/muipho.jpg";
import poster2 from "../../assets/mai.jpg";
import poster3 from "../../assets/ckbn.jpg";
import poster4 from "../../assets/batoi.jpg";

export default function FlimDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const posterMap = {
  "poster1.jpg": poster1,
  "poster2.jpg": poster2,
  "poster3.jpg": poster3,
  "poster4.jpg": poster4
};

  useEffect(() => {
    fetch(`http://localhost:3001/movies/${id}`)
      .then((res) => res.json())
      .then(data => 
        console.log(data) ||
        setMovie(data))
  }, [id])

  if (!movie) {
    return <h2 style={{ color: "white" }}>Không tìm thấy phim</h2>;
  }

  return (
    <div className="film-detail">
      <img src={posterMap[movie.poster]} />

      <div className="film-info">
        <h1>{movie.title}</h1>
        <p>{movie.description}</p>
        <p><b>Đạo diễn:</b> {movie.director}</p>
        <p><b>Năm:</b> {movie.year}</p>

        <button className="watch-btn">▶ Xem phim</button>
      </div>
    </div>
  );
}
