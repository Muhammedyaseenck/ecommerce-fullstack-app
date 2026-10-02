import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../api/axios";
import { logout } from "../store/authSlice";
import "./Navbar.css";

function Navbar() {
  const [showBanner, setShowBanner] = useState(true);
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [categories, setCategories] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);
  const count = useSelector((s) =>
    s.cart.items.reduce((n, i) => n + i.quantity, 0)
  );

  useEffect(() => {
    setQ(params.get("q") || "");
  }, [params]);

  useEffect(() => {
    api.get("/products").then((r) => {
      const list = r.data.results ?? r.data;
      setCategories([...new Set(list.map((p) => p.category).filter(Boolean))]);
    });
  }, []);

  const search = (e) => {
    e.preventDefault();
    navigate(`/products?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <header>
      {showBanner && !user && (
        <div className="announce">
          <p>
            Sign up and get 20% off to your first order.{" "}
            <Link to="/login">Sign Up Now</Link>
          </p>
          <button className="announce-close" onClick={() => setShowBanner(false)}>
            ×
          </button>
        </div>
      )}
      <nav className="navbar container">
        <Link to="/" className="logo">SHOP.CO</Link>
        <ul className="nav-links">
          <li><Link to="/products">Shop</Link></li>
          <li><Link to="/products?sort=new">New Arrivals</Link></li>
          <li className="dropdown">
            <span>Categories ▾</span>
            <div className="menu">
              {categories.map((c) => (
                <Link key={c} to={`/products?cat=${encodeURIComponent(c)}`}>{c}</Link>
              ))}
            </div>
          </li>
          {user && <li><Link to="/orders">My Orders</Link></li>}
        </ul>
        <form className="search" onSubmit={search}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" />
          </svg>
          <input
            placeholder="Search for products..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </form>
        <div className="nav-icons">
          <Link to="/cart" className="icon-link" aria-label="Cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 4h2l2.4 11h10.2L20 7H6" /><circle cx="9" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" />
            </svg>
            {count > 0 && <span className="badge">{count}</span>}
          </Link>
          {user ? (
            <button className="link-btn" onClick={() => { dispatch(logout()); navigate("/"); }}>
              Logout
            </button>
          ) : (
            <Link to="/login" className="icon-link" aria-label="Login">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3" /><path d="M6 19c1.5-3 10.5-3 12 0" />
              </svg>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;