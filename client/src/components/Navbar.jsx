import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <header>
      {showBanner && (
        <div className="announce">
          <p>
            Sign up and get 20% off to your first order.{" "}
            <Link to="/login">Sign Up Now</Link>
          </p>
          <button
            className="announce-close"
            onClick={() => setShowBanner(false)}
            aria-label="Close banner"
          >
            ×
          </button>
        </div>
      )}
      <nav className="navbar container">
        <Link to="/" className="logo">
          SHOP.CO
        </Link>
        <ul className="nav-links">
          <li>
            <Link to="/products">Shop</Link>
          </li>
          <li>
            <Link to="/products">On Sale</Link>
          </li>
          <li>
            <Link to="/products">New Arrivals</Link>
          </li>
        </ul>
        <div className="nav-icons">
          <Link to="/cart">Cart</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;