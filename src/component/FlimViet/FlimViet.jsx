import "./FlimViet.css";
import MovieCard from "../MovieCard/MovieCard";
import poster1 from "../../assets/3ngaysinhtu.jpg";
import poster2 from "../../assets/mai.jpg";
import poster3 from "../../assets/bogia.jpg";
import poster4 from "../../assets/diadao.jpg";
import poster5 from "../../assets/nhabanu.jpg";
import poster6 from "../../assets/cua.jpg";
export default function FlimViet() {
    const vietMovies = [
        { id: 1, title: "Chị Mười Ba", poster: poster1 },
        { id: 2, title: "Mai", poster: poster2 },
        { id: 3, title: "Bố Già", poster: poster3 },
        { id: 4, title: "Địa Đạo", poster: poster4 },
        { id: 5, title: "Nhà Bà Nữ", poster: poster5 },
        { id: 6, title: "Cua Lại Vợ Bầu", poster: poster6 },
    ];
    return (
        <section className="film-viet">
              <h2>🔥Phim Việt</h2>
              <div className="film-viet-list">
                {vietMovies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>
    );
}