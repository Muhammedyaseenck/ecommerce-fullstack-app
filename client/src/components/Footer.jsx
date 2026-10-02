import { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const COLUMNS = [
  { title: "Company", links: ["About", "Features", "Works", "Career"] },
  { title: "Help", links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"] },
  { title: "FAQ", links: ["Account", "Manage Deliveries", "Orders", "Payments"] },
  { title: "Resources", links: ["Size Guide", "Care Tips", "Style Blog", "Gift Cards"] },
];

function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    setDone(true);
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="newsletter">
          <h2>Stay upto date about our latest offers</h2>
          <form onSubmit={subscribe}>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="btn-white">Subscribe to Newsletter</button>
          </form>
          {done && <p className="thanks">Thanks for subscribing!</p>}
        </div>

        <div className="footer-cols">
          <div className="footer-brand">
            <Link to="/" className="logo">SHOP.CO</Link>
            <p>We have clothes that suit your style and which you're proud to wear. From women to men.</p>
          </div>
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h4>{c.title}</h4>
              <ul>
                {c.links.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <p className="copyright">SHOP.CO © 2026. Final year mini project.</p>
      </div>
    </footer>
  );
}

export default Footer;