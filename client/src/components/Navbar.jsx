import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";
import "./Navbar.css";

function Navbar() {
  const [showBanner, setShowBanner] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);
  const count = useSelector((s) =>
    s.cart.items.reduce((n, i) => n + i.quantity, 0)
  );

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
        <Link to="/" className="logo">
          SHOP.CO
        </Link>
        <ul className="nav-links">
          <li><Link to="/products">Shop</Link></li>
          <li><Link to="/products">New Arrivals</Link></li>
        </ul>
        <div className="nav-icons">
          <Link to="/cart">Cart ({count})</Link>
          {user ? (
            <button
              className="link-btn"
              onClick={() => {
                dispatch(logout());
                navigate("/");
              }}
            >
              Logout
            </button>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;