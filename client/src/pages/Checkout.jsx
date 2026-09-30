import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../api/axios";
import { line, fetchCart } from "../store/cartSlice";

function Checkout() {
  const items = useSelector((s) => s.cart.items).map(line);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0);

  const place = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await api.post("/orders");
      await dispatch(fetchCart());
      navigate("/order-summary", { state: { order: res.data } });
    } catch (err) {
      const d = err.response?.data;
      setError([d?.detail, ...(d?.items || [])].filter(Boolean).join(" ") || err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <h1>Checkout</h1>
      {items.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <div className="summary-box narrow">
          {items.map((i) => (
            <div className="sum-row" key={i.id}>
              <span>{i.name} × {i.quantity}</span>
              <b>${(i.price * i.quantity).toFixed(2)}</b>
            </div>
          ))}
          <div className="sum-row total"><span>Total</span><b>${subtotal.toFixed(2)}</b></div>
          {error && <p className="error-text">{error}</p>}
          <button className="btn full" onClick={place} disabled={busy}>
            {busy ? "Placing order..." : "Place Order"}
          </button>
        </div>
      )}
    </>
  );
}

export default Checkout;