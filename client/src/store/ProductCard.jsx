import { Link } from "react-router-dom";

function ProductCard({ p }) {
  return (
    <Link to={`/products/${p.id}`} className="product-card">
      <div className="product-img">
        <img src={p.image_url} alt={p.name} />
      </div>
      <h3>{p.name}</h3>
      <p className="price">${p.price}</p>
    </Link>
  );
}

export default ProductCard;