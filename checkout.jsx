import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import "./checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: "Cash on Delivery",
  });

  const [error, setError] = useState("");

  // Load Cart
  useEffect(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("bellaCart") || "[]"
      );

      setCart(Array.isArray(savedCart) ? savedCart : []);
    } catch (err) {
      console.error("Cart loading error:", err);
      setCart([]);
    }
  }, []);

  // Calculate Total
  const subtotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.price) * Number(item.quantity || 1),
    0
  );

  const shipping = subtotal >= 50 ? 0 : 5;
  const grandTotal = subtotal + shipping;

  // Handle Form Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // 5 Seconds Confetti Celebration
  useEffect(() => {
    if (!orderPlaced) return;

    const end = Date.now() + 5000;

    const colors = [
      "#ff69b4",
      "#ffb6c1",
      "#ffd700",
      "#da70d6",
      "#ffffff",
    ];

    const timer = setInterval(() => {
      if (Date.now() >= end) {
        clearInterval(timer);
        return;
      }

      confetti({
        particleCount: 6,
        angle: 60,
        spread: 65,
        origin: { x: 0 },
        colors,
      });

      confetti({
        particleCount: 6,
        angle: 120,
        spread: 65,
        origin: { x: 1 },
        colors,
      });
    }, 250);

    return () => clearInterval(timer);
  }, [orderPlaced]);

  // Place Order
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty!");
      return;
    }

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.pincode.trim()
    ) {
      setError("Please fill in all the required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Phone number must contain 10 digits.");
      return;
    }

    if (!/^[0-9]{6}$/.test(form.pincode)) {
      setError("Pincode must contain 6 digits.");
      return;
    }

    try {
      const newOrderId =
        "BB" + Date.now().toString().slice(-8);

      const newOrder = {
        id: newOrderId,
        customer: form,
        items: cart,
        subtotal,
        shipping,
        total: grandTotal,
        orderDate: new Date().toLocaleString(),
        status: "Order Placed",
      };

      const savedOrders = JSON.parse(
        localStorage.getItem("bellaOrders") || "[]"
      );

      if (!Array.isArray(savedOrders)) {
        throw new Error("Invalid order history");
      }

      localStorage.setItem(
        "bellaOrders",
        JSON.stringify([...savedOrders, newOrder])
      );

      localStorage.setItem("bellaCart", JSON.stringify([]));

      window.dispatchEvent(
        new Event("bellaCartUpdated")
      );

      setOrderId(newOrderId);
      setOrderPlaced(true);

    } catch (err) {
      console.error("Order Error:", err);
      setError("Unable to place order. Please try again.");
    }
  };

  // Order Success Screen
  if (orderPlaced) {
    return (
      <main className="checkout-success">

        <div className="success-card">

          <div className="success-icon">🎉</div>

          <span className="success-small">
            BELLA BLOOM
          </span>

          <h1>YAY! Your Order is Placed! 💗</h1>

          <p>
            Thank you for shopping with Bella Bloom.
            Your happiness is our priority!
          </p>

          <div className="order-number">
            Order ID: <strong>{orderId}</strong>
          </div>

          <div className="success-party">
            🎊 🎈 💝 🎁 🎀
          </div>

          <p className="success-thankyou">
            Get ready for something lovely!
          </p>

          <button
            className="success-home-btn"
            onClick={() => navigate("/")}
          >
            Continue Shopping 🛍️
          </button>

        </div>

      </main>
    );
  }

  // Empty Cart
  if (cart.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <h2>Your Cart is Empty! 🛍️</h2>

          <p>Add some lovely products before checkout.</p>

          <button onClick={() => navigate("/products")}>
            Explore Products
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">

      <section className="checkout-heading">
        <span>♡ BELLA BLOOM ♡</span>
        <h1>Checkout 💗</h1>
        <p>Almost there! Complete your order.</p>
      </section>

      {error && (
        <div className="checkout-error">
          {error}
        </div>
      )}

      <form
        className="checkout-layout"
        onSubmit={handlePlaceOrder}
      >

        {/* Customer Details */}
        <section className="checkout-form-card">

          <h2>👩 Customer Details</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="10 digit phone number"
            maxLength="10"
          />

          <h2 className="delivery-title">
            📦 Delivery Address
          </h2>

          <label>Full Address</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="House number, street, area"
            rows="3"
          />

          <label>City</label>
          <input
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Enter your city"
          />

          <label>Pincode</label>
          <input
            type="text"
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            placeholder="6 digit pincode"
            maxLength="6"
          />

          <h2 className="delivery-title">
            💳 Payment Method
          </h2>

          <label className="payment-option">
            <input
              type="radio"
              name="payment"
              value="Cash on Delivery"
              checked={form.payment === "Cash on Delivery"}
              onChange={handleChange}
            />
            Cash on Delivery
          </label>

          <label className="payment-option">
            <input
              type="radio"
              name="payment"
              value="Demo UPI"
              checked={form.payment === "Demo UPI"}
              onChange={handleChange}
            />
            Demo UPI (Simulation Only)
          </label>

          <p className="demo-note">
            This is a demo checkout. No real payment will be processed.
          </p>

        </section>

        {/* Order Summary */}
        <section className="checkout-summary">

          <h2>🛍️ Order Summary</h2>

          {cart.map((item) => (
            <div
              className="checkout-product"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.title}
              />

              <div>
                <h4>{item.title}</h4>
                <p>
                  Quantity: {item.quantity || 1}
                </p>
                <strong>
                  $
                  {(
                    Number(item.price) *
                    Number(item.quantity || 1)
                  ).toFixed(2)}
                </strong>
              </div>

            </div>
          ))}

          <div className="summary-line">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-line">
            <span>Shipping</span>
            <span>
              {shipping === 0
                ? "FREE"
                : `$${shipping.toFixed(2)}`}
            </span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>${grandTotal.toFixed(2)}</strong>
          </div>

          <button
            type="submit"
            className="place-order-btn"
          >
            🎉 Place Order
          </button>

          <button
            type="button"
            className="back-cart-btn"
            onClick={() => navigate("/cart")}
          >
            ← Back to Cart
          </button>

        </section>

      </form>

    </main>
  );
}

export default Checkout;