import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./wishlist.css";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [message, setMessage] = useState("");

  // Load Wishlist from Local Storage
  const loadWishlist = () => {
    try {
      const savedWishlist = JSON.parse(
        localStorage.getItem("bellaWishlist") || "[]"
      );

      setWishlist(
        Array.isArray(savedWishlist) ? savedWishlist : []
      );
    } catch (error) {
      console.error("Wishlist Loading Error:", error);
      setWishlist([]);
    }
  };

  // Load Wishlist when page opens
  useEffect(() => {
    loadWishlist();

    window.addEventListener("bellaWishlistUpdated", loadWishlist);
    window.addEventListener("storage", loadWishlist);

    return () => {
      window.removeEventListener(
        "bellaWishlistUpdated",
        loadWishlist
      );

      window.removeEventListener("storage", loadWishlist);
    };
  }, []);

  // Show Notification
  const showMessage = (text) => {
    setMessage(text);
  };

  // Remove Product from Wishlist
  const removeWishlist = (productId) => {
    try {
      const updatedWishlist = wishlist.filter(
        (product) => product.id !== productId
      );

      localStorage.setItem(
        "bellaWishlist",
        JSON.stringify(updatedWishlist)
      );

      setWishlist(updatedWishlist);

      window.dispatchEvent(
        new Event("bellaWishlistUpdated")
      );

      showMessage("Product removed from Wishlist! 💗");
    } catch (error) {
      console.error("Remove Wishlist Error:", error);
      showMessage("Unable to remove product.");
    }
  };

  // Add Product to Cart
  const moveToCart = (product) => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("bellaCart") || "[]"
      );

      if (!Array.isArray(savedCart)) {
        throw new Error("Invalid cart data");
      }

      const updatedCart = [...savedCart];

      const existingProduct = updatedCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        existingProduct.quantity =
          (Number(existingProduct.quantity) || 0) + 1;
      } else {
        updatedCart.push({
          ...product,
          quantity: 1,
        });
      }

      localStorage.setItem(
        "bellaCart",
        JSON.stringify(updatedCart)
      );

      // Remove product from Wishlist
      const updatedWishlist = wishlist.filter(
        (item) => item.id !== product.id
      );

      localStorage.setItem(
        "bellaWishlist",
        JSON.stringify(updatedWishlist)
      );

      setWishlist(updatedWishlist);

      window.dispatchEvent(
        new Event("bellaCartUpdated")
      );

      window.dispatchEvent(
        new Event("bellaWishlistUpdated")
      );

      showMessage("Product added to Cart successfully! 💝");
    } catch (error) {
      console.error("Move to Cart Error:", error);
      showMessage("Unable to add product to Cart.");
    }
  };

  // Add All Products to Cart
  const addAllToCart = () => {
    if (wishlist.length === 0) return;

    try {
      const savedCart = JSON.parse(
        localStorage.getItem("bellaCart") || "[]"
      );

      if (!Array.isArray(savedCart)) {
        throw new Error("Invalid cart data");
      }

      const updatedCart = [...savedCart];

      wishlist.forEach((product) => {
        const existingProduct = updatedCart.find(
          (item) => item.id === product.id
        );

        if (existingProduct) {
          existingProduct.quantity =
            (Number(existingProduct.quantity) || 0) + 1;
        } else {
          updatedCart.push({
            ...product,
            quantity: 1,
          });
        }
      });

      localStorage.setItem(
        "bellaCart",
        JSON.stringify(updatedCart)
      );

      // Clear Wishlist
      localStorage.setItem(
        "bellaWishlist",
        JSON.stringify([])
      );

      setWishlist([]);

      window.dispatchEvent(
        new Event("bellaCartUpdated")
      );

      window.dispatchEvent(
        new Event("bellaWishlistUpdated")
      );

      showMessage("All products added to Cart! 💗");
    } catch (error) {
      console.error("Add All to Cart Error:", error);
      showMessage("Unable to add products to Cart.");
    }
  };

  // Clear Entire Wishlist
  const clearWishlist = () => {
    const confirmClear = window.confirm(
      "Are you sure you want to clear your Wishlist?"
    );

    if (!confirmClear) return;

    try {
      localStorage.setItem(
        "bellaWishlist",
        JSON.stringify([])
      );

      setWishlist([]);

      window.dispatchEvent(
        new Event("bellaWishlistUpdated")
      );

      showMessage("Your Wishlist has been cleared! 💗");
    } catch (error) {
      console.error("Clear Wishlist Error:", error);
      showMessage("Unable to clear Wishlist.");
    }
  };

  return (
    <main className="wishlist-page">

      {/* Wishlist Heading */}
      <section className="wishlist-heading">
        <span>♡ YOUR PERSONAL COLLECTION ♡</span>

        <h1>My Wishlist 💗</h1>

        <p>
          All your favourite things, saved in one lovely place.
        </p>
      </section>

      {/* Notification */}
      {message && (
        <div className="details-toast">
          {message}

          <button
            onClick={() => setMessage("")}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}

      {wishlist.length === 0 ? (
        // Empty Wishlist
        <section className="empty-wishlist">

          <div className="empty-wishlist-icon">
            💝
          </div>

          <h2>Your Wishlist is Empty!</h2>

          <p>
            You haven't saved any favourite products yet.
            Start exploring and add something you love!
          </p>

          <Link
            to="/products"
            className="wishlist-shop-btn"
          >
            Explore Products 🎀
          </Link>

        </section>
      ) : (
        <section className="wishlist-content">

          {/* Wishlist Top Bar */}
          <div className="wishlist-topbar">

            <h2>
              Saved Products ({wishlist.length})
            </h2>

            <div className="wishlist-top-actions">

              <button
                className="add-all-btn"
                onClick={addAllToCart}
              >
                🛒 Add All to Cart
              </button>

              <button
                className="clear-wishlist-btn"
                onClick={clearWishlist}
              >
                Clear Wishlist
              </button>

            </div>
          </div>

          {/* Wishlist Product Grid */}
          <div className="wishlist-grid">

            {wishlist.map((product) => (

              <div
                className="wishlist-card"
                key={product.id}
              >

                {/* Remove Button */}
                <button
                  className="wishlist-remove"
                  onClick={() => removeWishlist(product.id)}
                  aria-label="Remove from wishlist"
                  title="Remove from Wishlist"
                >
                  ♥
                </button>

                {/* Product Image */}
                <Link to={`/product/${product.id}`}>
                  <div className="wishlist-image">
                    <img
                      src={product.image}
                      alt={product.title}
                    />
                  </div>
                </Link>

                {/* Product Information */}
                <div className="wishlist-info">

                  <span className="wishlist-category">
                    {product.category}
                  </span>

                  <h3>{product.title}</h3>

                  {/* Rating */}
                  <p className="wishlist-rating">
                    ⭐{" "}
                    {Number(
                      product.rating?.rate || 0
                    ).toFixed(1)}

                    <span>
                      ({product.rating?.count || 0} reviews)
                    </span>
                  </p>

                  {/* Price */}
                  <h4>
                    ${Number(product.price || 0).toFixed(2)}
                  </h4>

                  {/* Action Buttons */}
                  <div className="wishlist-actions">

                    <button
                      className="wishlist-cart-btn"
                      onClick={() => moveToCart(product)}
                    >
                      🛒 Add to Cart
                    </button>

                    <Link
                      to={`/product/${product.id}`}
                      className="wishlist-view-btn"
                    >
                      View Details
                    </Link>

                  </div>
                </div>
              </div>
            ))}

          </div>

          {/* Continue Shopping */}
          <div className="wishlist-bottom">
            <Link to="/products">
              ← Continue Shopping
            </Link>
          </div>

        </section>
      )}

    </main>
  );
}

export default Wishlist;