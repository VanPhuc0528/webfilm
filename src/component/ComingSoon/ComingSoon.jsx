import "./ComingSoon.css";
import MovieCard from "../MovieCard/MovieCard";

import poster1 from "../../assets/muipho.jpg";
import poster2 from "../../assets/tho.jpg";
import poster3 from "../../assets/bauvat.png";
import poster4 from "../../assets/batoi.jpg";

const hotMovies = [
  { id: 1, title: "Mùi Phở", poster: poster1 },
  { id: 2, title: "Thỏ Ơi", poster: poster2 },
  { id: 3, title: "Máu Vật Trời Cho", poster: poster3 },
  { id: 4, title: "Nhà ba tôi một phòng", poster: poster4 },
];

export default function FilmHot() {
  return (
    <section className="film-coming-soon">
      <h2>Sắp ra mắt</h2>
      <div className="film-coming-soon-list">
        {hotMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
