import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import "./home.css";

const BRANDS = ["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"];

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((r) => setProducts(r.data.results ?? r.data));
  }, []);

  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];

  return (
    <>
      <section className="hero2">
        <div className="hero2-text">
          <h1>Find clothes that matches your style</h1>
          <p>
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of style.
          </p>
          <Link to="/products" className="btn">Shop Now</Link>
          <div className="stats">
            <div><b>{products.length}</b><span>Products</span></div>
            <div><b>{categories.length}</b><span>Categories</span></div>
            <div><b>Free</b><span>Easy checkout</span></div>
          </div>
        </div>
        <div className="hero2-img">
          <img src="/hero-models.png" alt="" onError={(e) => (e.target.style.display = "none")} />
        </div>
      </section>

      <div className="brand-strip">
        {BRANDS.map((b) => <span key={b}>{b}</span>)}
      </div>

      <h2 className="section-title">New Arrivals</h2>
      <div className="grid">
        {products.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
      <div className="center-row">
        <Link to="/products" className="btn btn-outline">View All</Link>
      </div>

      {products.length > 4 && (
        <>
          <h2 className="section-title">More Styles</h2>
          <div className="grid">
            {products.slice(4, 8).map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
          <div className="center-row">
            <Link to="/products" className="btn btn-outline">View All</Link>
          </div>
        </>
      )}

      {categories.length > 0 && (
        <>
          <h2 className="section-title">Browse by Category</h2>
          <div className="cat-grid">
            {categories.map((c) => (
              <Link key={c} to={`/products?cat=${encodeURIComponent(c)}`} className="cat-tile">
                {c}
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default Home;