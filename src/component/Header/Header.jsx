import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header className="header">
      <h1 onClick={() => navigate("/")}>MePhimViet</h1>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/series">Series</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="header-buttons">
        <button
          className="premium-button"
          onClick={() => navigate("/premium")}
        >
          <strong>Premium</strong>
        </button>

        <input className="search-input" placeholder="Search..." />

        {user ? (
          <div className="user-info">
            Xin chào, <b>{user.username}</b>
            <button className="logout-button" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <button className="login-button" onClick={() => navigate("/login")}>
            Login
          </button>
        )}
      </div>
    </header>
  );
}