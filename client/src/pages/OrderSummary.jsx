import { Link, useLocation } from "react-router-dom";

function OrderSummary() {
  const order = useLocation().state?.order;

  if (!order)
    return (
      <p>
        No recent order. <Link to="/products" className="underline">Continue shopping</Link>
      </p>
    );

  return (
    <div className="summary-box narrow">
      <h1>Order Confirmed</h1>
      <p className="muted">Order #{order.id} · {order.status}</p>
      {order.items.map((i) => (
        <div className="sum-row" key={i.id}>
          <span>{i.product_name} × {i.quantity}</span>
          <b>${Number(i.subtotal).toFixed(2)}</b>
        </div>
      ))}
      <div className="sum-row total"><span>Total</span><b>${order.total_price}</b></div>
      <Link to="/products" className="btn full center">Continue Shopping</Link>
    </div>
  );
}

export default OrderSummary;