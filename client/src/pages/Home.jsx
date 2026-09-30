import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((r) => setProducts(r.data.results ?? r.data));
  }, []);

  return (
    <>
      <section className="hero">
        <div>
          <h1>Find clothes that matches your style</h1>
          <p>
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality.
          </p>
          <Link to="/products" className="btn">Shop Now</Link>
        </div>
      </section>
      <h2 className="section-title">New Arrivals</h2>
      <div className="grid">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </>
  );
}

export default Home;