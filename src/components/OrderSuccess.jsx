
function OrderSuccess({ onContinue }) {
  return (
    <div className="order-success">
      <div className="success-icon">🎉</div>

      <h1>Order Placed Successfully!</h1>

      <h2>Thank You for Shopping with ShopEase ❤️</h2>

      <p>
        Your order has been confirmed successfully.
      </p>

      <p>
        We hope you enjoy your purchase!
      </p>

      <div className="success-badge">
        ✓ Order Confirmation Successful
      </div>

      <button onClick={onContinue}>
        Continue Shopping →
      </button>
    </div>
  );
}

export default OrderSuccess;
