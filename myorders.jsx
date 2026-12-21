import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, ShoppingBag, Calendar, MapPin, XCircle } from "lucide-react";
import "./myorders.css";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Load orders from Local Storage
  useEffect(() => {
    loadOrders();

    const handleUpdate = () => loadOrders();

    window.addEventListener("storage", handleUpdate);

    return () => {
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  const loadOrders = () => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("bellaOrders") || "[]"
      );

      setOrders(Array.isArray(savedOrders) ? savedOrders : []);
    } catch (error) {
      console.error("Unable to load orders:", error);
      setOrders([]);
    }
  };

  // Cancel order (demo)
  const cancelOrder = (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    const updatedOrders = orders.map((order) =>
      order.id === orderId
        ? { ...order, status: "Cancelled" }
        : order
    );

    localStorage.setItem("bellaOrders", JSON.stringify(updatedOrders));

    setOrders(updatedOrders);
    setSelectedOrder(null);
  };

  const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "Date not available";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="myorders-page">
      <div className="myorders-header">
        <span className="myorders-tag">YOUR SHOPPING JOURNEY 💗</span>
        <h1>My Orders</h1>
        <p>All your beautiful purchases, in one place!</p>
      </div>

      <div className="myorders-container">
        <div className="myorders-title">
          <h2>Order History</h2>
          <span>{orders.length} Orders</span>
        </div>

        {orders.length === 0 ? (
          <div className="no-orders">
            <ShoppingBag size={65} />
            <h2>No Orders Yet!</h2>
            <p>
              You haven't placed any orders yet. Start shopping
              and discover something beautiful.
            </p>
            <Link to="/products" className="shop-now-btn">
              Start Shopping 💕
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders
              .slice()
              .reverse()
              .map((order) => (
                <div className="order-card" key={order.id}>
                  <div className="order-card-header">
                    <div>
                      <span className="order-label">ORDER ID</span>
                      <h3>#{order.id}</h3>
                    </div>

                    <span
                      className={`order-status ${(
                        order.status || "Placed"
                      ).toLowerCase()}`}
                    >
                      {order.status || "Placed"}
                    </span>
                  </div>

                  <div className="order-info">
                    <div>
                      <Calendar size={17} />
                      <span>{formatDate(order.orderDate)}</span>
                    </div>

                    <div>
                      <Package size={17} />
                      <span>
                        {order.items?.length || 0} Product(s)
                      </span>
                    </div>

                    <div>
                      <ShoppingBag size={17} />
                      <span>
                        {order.customer?.name || "Customer"}
                      </span>
                    </div>
                  </div>

                  <div className="order-products-preview">
                    {(order.items || []).slice(0, 3).map((item, index) => (
                      <div
                        className="order-product-mini"
                        key={`${item.id}-${index}`}
                      >
                        <img src={item.image} alt={item.title} />
                        <div>
                          <p>{item.title}</p>
                          <span>Qty: {item.quantity || 1}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="order-card-footer">
                    <div>
                      <span>Total Amount</span>
                      <h3>${Number(order.total || 0).toFixed(2)}</h3>
                    </div>

                    <div className="order-actions">
                      <button
                        className="view-order-btn"
                        onClick={() => setSelectedOrder(order)}
                      >
                        View Details
                      </button>

                      {order.status !== "Cancelled" && (
                        <button
                          className="cancel-order-btn"
                          onClick={() => cancelOrder(order.id)}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Order Details Popup */}
      {selectedOrder && (
        <div
          className="order-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="order-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setSelectedOrder(null)}
            >
              ×
            </button>

            <h2>Order Details 💗</h2>

            <p className="modal-order-id">
              Order ID: #{selectedOrder.id}
            </p>

            <div className="modal-status">
              Status: {selectedOrder.status || "Placed"}
            </div>

            <h3>Customer Information</h3>

            <p>
              Name: {selectedOrder.customer?.name || "Not available"}
            </p>
            <p>
              Email: {selectedOrder.customer?.email || "Not available"}
            </p>
            <p>
              Phone: {selectedOrder.customer?.phone || "Not available"}
            </p>
            <p>
              Address: {selectedOrder.customer?.address || "Not available"}
            </p>
            <p>
              City: {selectedOrder.customer?.city || "Not available"}
            </p>
            <p>
              Pincode: {selectedOrder.customer?.pincode || "Not available"}
            </p>

            <h3>Products</h3>

            {(selectedOrder.items || []).map((item, index) => (
              <div
                className="modal-product"
                key={`${item.id}-${index}`}
              >
                <img src={item.image} alt={item.title} />

                <div>
                  <p>{item.title}</p>
                  <span>
                    Quantity: {item.quantity || 1}
                  </span>
                  <span>
                    Price: $
                    {(Number(item.price || 0) * (item.quantity || 1)).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}

            <div className="modal-total">
              <p>Subtotal: ${Number(selectedOrder.subtotal || 0).toFixed(2)}</p>
              <p>Shipping: ${Number(selectedOrder.shipping || 0).toFixed(2)}</p>
              <h3>
                Total: ${Number(selectedOrder.total || 0).toFixed(2)}
              </h3>
            </div>

            <button
              className="modal-done-btn"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyOrders;