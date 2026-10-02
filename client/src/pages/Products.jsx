import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState("none");
  const q = (params.get("q") || "").toLowerCase();
  const category = params.get("cat") || "All";

  useEffect(() => {
    api.get("/products").then((r) => setProducts(r.data.results ?? r.data));
  }, []);

  useEffect(() => {
    setSort(params.get("sort") === "new" ? "new" : "none");
  }, [params]);

  const categories = ["All", ...new Set(products.map((p) => p.category).filter(Boolean))];
  let shown = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (!q || p.name.toLowerCase().includes(q))
  );
  if (sort === "low") shown = [...shown].sort((a, b) => a.price - b.price);
  if (sort === "high") shown = [...shown].sort((a, b) => b.price - a.price);
  if (sort === "new") shown = [...shown].sort((a, b) => b.id - a.id);

  let title = "Shop";
  if (q) title = `Results for "${q}"`;
  else if (category !== "All") title = category;
  else if (sort === "new") title = "New Arrivals";

  return (
    <>
      <div className="list-head">
        <h1>{title}</h1>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="none">Sort by: Default</option>
          <option value="new">Newest</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>
      <div className="chips">
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? "chip active" : "chip"}
            onClick={() => setParams(c === "All" ? {} : { cat: c })}
          >
            {c}
          </button>
        ))}
      </div>
      {shown.length === 0 && <p className="muted">No products found.</p>}
      <div className="grid">
        {shown.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </>
  );
}

export default Products;