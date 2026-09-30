import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { line, updateItem, removeItem } from "../store/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const access = useSelector((s) => s.auth.access);
  const items = useSelector((s) => s.cart.items).map(line);
  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0);
  const delivery = items.length ? 15 : 0;

  if (!access)
    return (
      <p>
        Please <Link to="/login" className="underline">log in</Link> to see your cart.
      </p>
    );

  return (
    <>
      <h1>Your Cart</h1>
      {items.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <div className="cart-layout">
          <div className="cart-box">
            {items.map((i) => (
              <div className="cart-row" key={i.id}>
                <div className="cart-img"><img src={i.image} alt={i.name} /></div>
                <div className="cart-info">
                  <div className="cart-top">
                    <h3>{i.name}</h3>
                    <button className="link-btn red" onClick={() => dispatch(removeItem(i.id))}>
                      Remove
                    </button>
                  </div>
                  <div className="cart-bottom">
                    <p className="price">${(i.price * i.quantity).toFixed(2)}</p>
                    <div className="qty">
                      <button onClick={() => i.quantity > 1 && dispatch(updateItem({ product_id: i.id, quantity: i.quantity - 1 }))}>−</button>
                      <span>{i.quantity}</span>
                      <button onClick={() => dispatch(updateItem({ product_id: i.id, quantity: i.quantity + 1 }))}>+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="summary-box">
            <h3>Order Summary</h3>
            <div className="sum-row"><span>Subtotal</span><b>${subtotal.toFixed(2)}</b></div>
            <div className="sum-row"><span>Delivery Fee</span><b>${delivery.toFixed(2)}</b></div>
            <div className="sum-row total"><span>Total</span><b>${(subtotal + delivery).toFixed(2)}</b></div>
            <button className="btn full" onClick={() => navigate("/checkout")}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Cart;