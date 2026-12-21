import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./productdetail.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch Product Details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found!");
        }

        const data = await response.json();

        setProduct(data);
        setQuantity(1);

      } catch (err) {
        console.error("Product Fetch Error:", err);
        setError("Unable to load product details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Show Notification
  const showMessage = (text) => {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  // Add Product to Cart
  const addToCart = () => {
    try {
      if (!product) return false;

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
          (Number(existingProduct.quantity) || 0) + quantity;
      } else {
        updatedCart.push({
          ...product,
          quantity: quantity,
        });
      }

      localStorage.setItem(
        "bellaCart",
        JSON.stringify(updatedCart)
      );

      window.dispatchEvent(
        new Event("bellaCartUpdated")
      );

      showMessage("Product added to Cart successfully! 💗");

      return true;

    } catch (err) {
      console.error("Add to Cart Error:", err);
      showMessage("Unable to add product to Cart.");
      return false;
    }
  };

  // Buy Now
  const buyNow = () => {
    const success = addToCart();

    if (success) {
      navigate("/cart");
    }
  };

  // Add Product to Wishlist
  const addToWishlist = () => {
    try {
      if (!product) return;

      const savedWishlist = JSON.parse(
        localStorage.getItem("bellaWishlist") || "[]"
      );

      if (!Array.isArray(savedWishlist)) {
        throw new Error("Invalid wishlist data");
      }

      const alreadyExists = savedWishlist.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        showMessage("This product is already in your Wishlist! 💗");
        return;
      }

      const updatedWishlist = [
        ...savedWishlist,
        product,
      ];

      localStorage.setItem(
        "bellaWishlist",
        JSON.stringify(updatedWishlist)
      );

      window.dispatchEvent(
        new Event("bellaWishlistUpdated")
      );

      showMessage("Product added to Wishlist successfully! 💝");

    } catch (err) {
      console.error("Wishlist Error:", err);
      showMessage("Unable to add product to Wishlist.");
    }
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="details-message">
        <div className="details-loader"></div>

        <h2>
          Loading your lovely product... 💗
        </h2>
      </div>
    );
  }

  // Error Screen
  if (error || !product) {
    return (
      <div className="details-message">

        <h2>Oops! 😢</h2>

        <p>
          {error || "Product not found."}
        </p>

        <button
          onClick={() => navigate("/products")}
        >
          Back to Products
        </button>

      </div>
    );
  }

  return (
    <main className="details-page">

      {/* Breadcrumb */}

      <div className="details-breadcrumb">

        <span onClick={() => navigate("/")}>
          Home
        </span>

        {" / "}

        <span onClick={() => navigate("/products")}>
          Products
        </span>

        {" / "}

        <span>
          {product.category}
        </span>

      </div>

      {/* Success Message */}

      {message && (
        <div className="details-toast">
          {message}
        </div>
      )}

      {/* Product Details */}

      <section className="details-container">

        {/* Product Image */}

        <div className="details-image-box">

          <span className="details-badge">
            ♡ Lovely Pick
          </span>

          <img
            src={product.image}
            alt={product.title}
          />

        </div>

        {/* Product Information */}

        <div className="details-info">

          <span className="details-category">
            {product.category}
          </span>

          <h1>
            {product.title}
          </h1>

          {/* Rating */}

          <div className="details-rating">

            ⭐ {product.rating?.rate || 0} / 5

            <span>
              ({product.rating?.count || 0} customer reviews)
            </span>

          </div>

          {/* Price */}

          <h2 className="details-price">
            ${Number(product.price).toFixed(2)}
          </h2>

          <div className="details-divider"></div>

          {/* Description */}

          <h3>
            Product Description
          </h3>

          <p className="details-description">
            {product.description}
          </p>

          {/* Quantity */}

          <div className="quantity-section">

            <span>
              Quantity:
            </span>

            <div className="quantity-control">

              <button
                onClick={() =>
                  setQuantity((previous) =>
                    Math.max(1, previous - 1)
                  )
                }
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>
                {quantity}
              </span>

              <button
                onClick={() =>
                  setQuantity((previous) => previous + 1)
                }
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>

          </div>

          {/* Total Price */}

          <div className="details-total">

            Total: $
            {(Number(product.price) * quantity).toFixed(2)}

          </div>

          {/* Action Buttons */}

          <div className="details-buttons">

            <button
              className="add-cart-btn"
              onClick={addToCart}
            >
              🛒 Add To Cart
            </button>

            <button
              className="buy-now-btn"
              onClick={buyNow}
            >
              Buy Now 💗
            </button>

            <button
              className="add-wishlist-btn"
              onClick={addToWishlist}
            >
              ❤️ Add to Wishlist
            </button>

          </div>

          {/* Benefits */}

          <div className="details-benefits">

            <p>
              🎀 Beautiful Shopping Experience
            </p>

            <p>
              💝 Explore More Lovely Collections
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}

export default ProductDetails;