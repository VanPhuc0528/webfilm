import "./FlimHot.css";
import MovieCard from "../MovieCard/MovieCard";

import poster1 from "../../assets/ckbn.jpg";
import poster2 from "../../assets/mai.jpg";
import poster3 from "../../assets/btbt.jpg";
import poster4 from "../../assets/muado.jpg";
import poster5 from "../../assets/ctbl.jpg";
import poster6 from "../../assets/lamgiauvoima.jpg";


const hotMovies = [
  { id: 1, title: "Con Kể Ba Nghe", poster: poster1 },
  { id: 2, title: "Mai", poster: poster2 },
  { id: 3, title: "Bộ Tứ Báo Thù", poster: poster3 },
  { id: 4, title: "Mưa Đỏ", poster: poster4 },
  { id: 5, title: "Chị Mười Ba", poster: poster5 },
  { id: 6, title: "Làm Giàu Với Ma", poster: poster6 },
];

export default function FilmHot() {
  return (
    <section className="film-hot">
      <h2>🔥 Phim Hot</h2>
      <div className="film-hot-list">
        {hotMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
