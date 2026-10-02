import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import "./orders.css";

function Orders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/orders")
      .then((r) => setOrders(r.data.results ?? r.data))
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="error-text">Could not load orders: {error}</p>;
  if (!orders) return <p>Loading...</p>;

  return (
    <>
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <p className="muted">
          You have no orders yet. <Link to="/products" className="underline">Start shopping</Link>
        </p>
      ) : (
        <div className="orders-list">
          {orders.map((o) => (
            <div className="order-card" key={o.id}>
              <div className="order-head">
                <div>
                  <b>Order #{o.id}</b>
                  <p className="muted">{new Date(o.created_at).toLocaleString()}</p>
                </div>
                <span className="status">{o.status}</span>
              </div>
              {o.items.map((i) => (
                <div className="order-line" key={i.id}>
                  <div className="order-thumb">
                    <img src={i.image_url} alt={i.product_name} />
                  </div>
                  <span className="order-name">{i.product_name} × {i.quantity}</span>
                  <b>${Number(i.subtotal).toFixed(2)}</b>
                </div>
              ))}
              <div className="order-total">
                <span>Total</span>
                <b>${o.total_price}</b>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default Orders;