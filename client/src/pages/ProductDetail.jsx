import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../api/axios";
import { addToCart } from "../store/cartSlice";

function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const access = useSelector((s) => s.auth.access);
  const cartError = useSelector((s) => s.cart.error);

  useEffect(() => {
    api.get(`/products/${id}`).then((r) => setP(r.data));
  }, [id]);

  if (!p) return <p>Loading...</p>;

  const needLogin = () =>
    navigate("/login", { state: { from: `/products/${id}` } });

  const add = async () => {
    if (!access) return needLogin();
    const res = await dispatch(addToCart({ product_id: p.id, quantity: qty }));
    setMsg(res.error ? "" : "Added to cart!");
  };

  const buyNow = async () => {
    if (!access) return needLogin();
    const res = await dispatch(addToCart({ product_id: p.id, quantity: qty }));
    if (!res.error) navigate("/checkout");
  };

  return (
    <div className="detail">
      <div className="detail-img">
        <img src={p.image_url} alt={p.name} />
      </div>
      <div>
        <h1>{p.name}</h1>
        <p className="price big">${p.price}</p>
        <p className="muted">{p.description}</p>
        <p className={p.stock > 0 ? "stock ok" : "stock out"}>
          {p.stock > 0 ? (p.stock < 5 ? `Only ${p.stock} left` : "In stock") : "Out of stock"}
        </p>
        <div className="buy-row">
          <div className="qty">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(Math.min(p.stock, qty + 1))}>+</button>
          </div>
          <button className="btn grow" disabled={p.stock < 1} onClick={add}>
            Add to Cart
          </button>
        </div>
        <div className="buy-row">
          <button className="btn btn-outline grow" disabled={p.stock < 1} onClick={buyNow}>
            Buy Now
          </button>
        </div>
        {msg && <p className="ok-text">{msg}</p>}
        {cartError && <p className="error-text">{cartError}</p>}
      </div>
    </div>
  );
}

export default ProductDetail;