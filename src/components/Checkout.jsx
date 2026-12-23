
function Checkout({ cart, onBack, onPlaceOrder }) {
  const USD_TO_INR = 90;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder();
  };

  return (
    <div className="checkout-page">

      <h1>🛍️ Secure Checkout</h1>

      <p className="checkout-subtitle">
        Complete your details to place your order.
      </p>

      {/* Order Summary */}

      <div className="checkout-summary">
        <h2>📦 Order Summary</h2>

        {cart.map((item) => (
          <div className="checkout-item" key={item.id}>
            <div>
              <h3>{item.title}</h3>
              <p>Quantity: {item.quantity}</p>
            </div>

            <strong>
              ₹{(
                item.price *
                item.quantity *
                USD_TO_INR
              ).toFixed(2)}
            </strong>
          </div>
        ))}

        <div className="checkout-total">
          <h2>Total Amount</h2>
          <h2>
            ₹{(total * USD_TO_INR).toFixed(2)}
          </h2>
        </div>
      </div>

      {/* Customer Details */}

      <div className="checkout-form-section">
        <h2>👤 Customer Details</h2>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter 10-digit phone number"
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <label>Delivery Address</label>
          <textarea
            placeholder="Enter your complete delivery address"
            required
          />

          <button type="submit" className="place-order-btn">
            Place Order →
          </button>

        </form>

        <button
          type="button"
          className="back-cart-btn"
          onClick={onBack}
        >
          ← Back to Cart
        </button>

      </div>

      <p className="secure-message">
        🔒 Thank you for choosing ShopEase!
      </p>

    </div>
  );
}

export default Checkout;
