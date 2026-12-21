import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./cart.css";

function Cart() {

  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bellaCart") || "[]");
    } catch {
      return [];
    }
  });

  // Save cart in Local Storage
  useEffect(() => {
    localStorage.setItem("bellaCart", JSON.stringify(cartItems));

    window.dispatchEvent(new Event("bellaCartUpdated"));
  }, [cartItems]);

  // Increase quantity
  const increaseQuantity = (id) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product
  const removeItem = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Shipping charge
  const shipping = subtotal === 0 ? 0 : 0;

  // Grand total
  const grandTotal = subtotal + shipping;

  // Total quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="cart-page">

      {/* Heading */}

      <section className="cart-heading">

        <span>♡ BELLA BLOOM SHOPPING ♡</span>

        <h1>My Shopping Cart 🛍️</h1>

        <p>Your lovely picks are waiting for you!</p>

      </section>

      {cartItems.length === 0 ? (

        /* Empty Cart */

        <section className="empty-cart">

          <div className="empty-cart-icon">
            🛍️
          </div>

          <h2>Your Cart is Empty!</h2>

          <p>
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link to="/products" className="continue-shopping">
            Explore Products 💗
          </Link>

        </section>

      ) : (

        <section className="cart-layout">

          {/* Cart Products */}

          <div className="cart-products">

            <div className="cart-top-bar">

              <h2>
                Your Items ({totalItems})
              </h2>

              <button
                className="clear-cart-btn"
                onClick={clearCart}
              >
                Clear Cart
              </button>

            </div>

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                {/* Image */}

                <div className="cart-item-image">

                  <img
                    src={item.image}
                    alt={item.title}
                  />

                </div>

                {/* Product Information */}

                <div className="cart-item-info">

                  <span className="cart-category">
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>

                  <p className="cart-item-price">
                    ${item.price.toFixed(2)}
                  </p>

                  {/* Quantity */}

                  <div className="cart-quantity">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-item-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    🗑️ Remove
                  </button>

                </div>

                {/* Item Total */}

                <div className="cart-item-total">

                  <span>Item Total</span>

                  <h3>
                    ${(item.price * item.quantity).toFixed(2)}
                  </h3>

                </div>

              </div>

            ))}

            <Link to="/products" className="back-shopping">
              ← Continue Shopping
            </Link>

          </div>

          {/* Order Summary */}

          <aside className="cart-summary">

            <h2>Order Summary 💗</h2>

            <div className="summary-row">

              <span>Total Items</span>

              <span>{totalItems}</span>

            </div>

            <div className="summary-row">

              <span>Subtotal</span>

              <span>${subtotal.toFixed(2)}</span>

            </div>

            <div className="summary-row">

              <span>Shipping</span>

              <span className="free-shipping">
                FREE
              </span>

            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">

              <span>Grand Total</span>

              <h2>${grandTotal.toFixed(2)}</h2>

            </div>

           <Link to="/checkout" className="checkout-btn">
           Proceed to Checkout 💗

            </Link>

            <p className="secure-message">
              💝 Thank you for shopping with Bella Bloom!
            </p>

          </aside>

        </section>

      )}

    </main>
  );
}

export default Cart;