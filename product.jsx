import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./product.css";

function Product() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  // Fetch products and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products"),
          fetch("https://fakestoreapi.com/products/categories"),
        ]);

        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error("Unable to fetch products.");
        }

        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();

        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        setError("Oops! Products could not be loaded. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Search and filter
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sorting
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating.rate - a.rating.rate);
  }

  if (loading) {
    return (
      <div className="product-message">
        <div className="loader"></div>
        <h2>Loading your favourite products...</h2>
        <p>Please wait a moment 💗</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-message">
        <h2>Oops! Something went wrong 😢</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="product-page">

      {/* Heading */}
      <section className="product-heading">
        <span className="heading-tag">✨ Made for your happiness ✨</span>
        <h1>Our Beautiful Collection</h1>
        <p>Discover something lovely, just for you! 💕</p>
      </section>

      {/* Search and Filters */}
      <section className="filter-section">

        <input
          type="text"
          placeholder="🔍 Search your favourite products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>

      </section>

      {/* Product Count */}
      <div className="product-count">
        <p>
          Showing <strong>{filteredProducts.length}</strong> lovely products 💗
        </p>
      </div>

      {/* Product Cards */}
      {filteredProducts.length === 0 ? (
        <div className="empty-products">
          <h2>No products found! 🥺</h2>
          <p>Try searching with another product name.</p>

          <button
            onClick={() => {
              setSearch("");
              setCategory("all");
              setSort("default");
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <section className="product-grid">

          {filteredProducts.map((item) => (
            <div className="product-card" key={item.id}>

              <div className="product-image">
                <span className="product-badge">Lovely Pick</span>

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
              </div>

              <div className="product-info">

                <span className="product-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <div className="product-rating">
                  ⭐ {item.rating.rate} / 5
                  <span>({item.rating.count} reviews)</span>
                </div>

                <h2 className="product-price">
                  ${item.price.toFixed(2)}
                </h2>

                <Link
                  to={`/product/${item.id}`}
                  className="view-product-btn"
                >
                  View Details →
                </Link>

              </div>
            </div>
          ))}

        </section>
      )}

    </div>
  );
}

export default Product;