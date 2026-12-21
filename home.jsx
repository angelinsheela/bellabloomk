import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [productRes, categoryRes] = await Promise.all([
          fetch("https://fakestoreapi.com/products?limit=8"),
          fetch("https://fakestoreapi.com/products/categories"),
        ]);

        if (!productRes.ok || !categoryRes.ok) {
          throw new Error("Failed to load data");
        }

        const productData = await productRes.json();
        const categoryData = await categoryRes.json();

        setProducts(productData);
        setCategories(categoryData);
      } catch (error) {
        console.error("Home page error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <main className="home-page">

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-tag">
            ✨ WELCOME TO BELLA BLOOM ✨
          </span>

          <h1>
            Find Your <span>Perfect</span> Style
          </h1>

          <p>
            Discover beautiful collections, explore amazing products
            and make every shopping moment special.
          </p>

          <Link to="/products" className="hero-btn">
            Shop Now 💗
          </Link>

          <div className="hero-benefits">
            <span>♡ Quality Products</span>
            <span>♡ Amazing Collections</span>
          </div>

        </div>

        <div className="hero-decoration">
          <div className="hero-circle">
            <span>🎀</span>
            <h2>Love Yourself</h2>
            <p>Shop Beautifully</p>
          </div>

          <span className="floating-heart heart-one">♡</span>
          <span className="floating-heart heart-two">✿</span>
          <span className="floating-heart heart-three">♡</span>
        </div>

      </section>

      {/* CATEGORY SECTION */}

      <section className="home-categories">

        <div className="section-heading">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Shop By Category 🌷</h2>
          <p>Find something special in every collection.</p>
        </div>

        <div className="category-grid">

          {categories.map((category, index) => (
            <Link
              to="/products"
              key={category}
              className="category-card"
            >
              <div className="category-icon">
                {["👗", "💎", "👜", "💻"][index % 4]}
              </div>

              <h3>
                {category.charAt(0).toUpperCase() +
                  category.slice(1)}
              </h3>

              <span>Explore Collection →</span>
            </Link>
          ))}

        </div>

      </section>

      {/* TRENDING PRODUCTS */}

      <section className="trending-section">

        <div className="section-heading">
          <span>OUR FAVOURITES</span>
          <h2>Trending Products 💕</h2>
          <p>Discover some of our popular picks.</p>
        </div>

        {loading ? (
          <div className="home-loading">
            <div className="home-loader"></div>
            <p>Finding beautiful products for you...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="home-error">
            <p>Products are unavailable right now.</p>
            <Link to="/products">Explore Products</Link>
          </div>
        ) : (

          <div className="trending-grid">

            {products.slice(0, 4).map((product) => (

              <div className="trending-card" key={product.id}>

                <div className="trending-image">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                  />
                </div>

                <div className="trending-info">

                  <span>{product.category}</span>

                  <h3>{product.title}</h3>

                  <p className="trending-rating">
                    ⭐ {product.rating.rate} / 5
                  </p>

                  <h4>${product.price.toFixed(2)}</h4>

                  <Link to="/products">
                    Explore Products →
                  </Link>

                </div>

              </div>

            ))}

          </div>

        )}

        <div className="explore-all">
          <Link to="/products">
            View All Products →
          </Link>
        </div>

      </section>

      {/* SPECIAL OFFER */}

      <section className="special-offer">

        <div>
          <span>💗 A LITTLE SOMETHING SPECIAL</span>

          <h2>Make Your Shopping Beautiful!</h2>

          <p>
            Explore our collections and find your next favourite
            product today.
          </p>

          <Link to="/products">
            Start Shopping →
          </Link>
        </div>

        <div className="offer-decoration">
          🎁
        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="why-section">

        <div className="section-heading">
          <span>THE BELLA BLOOM EXPERIENCE</span>
          <h2>Why Shop With Us? 💖</h2>
        </div>

        <div className="why-grid">

          <div className="why-card">
            <span>🛍️</span>
            <h3>Easy Shopping</h3>
            <p>Explore products with a simple shopping experience.</p>
          </div>

          <div className="why-card">
            <span>💝</span>
            <h3>Lovely Collections</h3>
            <p>Discover different categories and exciting products.</p>
          </div>

          <div className="why-card">
            <span>🔒</span>
            <h3>Easy Cart Management</h3>
            <p>Manage your favourite items in one place.</p>
          </div>

          <div className="why-card">
            <span>📱</span>
            <h3>Responsive Design</h3>
            <p>Enjoy shopping on mobile, tablet and desktop.</p>
          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;