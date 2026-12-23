
function Cart({ cart, onChangeQuantity, onRemove, onClose, onCheckout }) {
  const USD_TO_INR = 90;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>🛒 Your Shopping Cart</h2>

        <button onClick={onClose}>
          Continue Shopping
        </button>
      </div>

      {cart.length === 0 ? (
        <h3>Your cart is empty!</h3>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-product" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div className="cart-product-info">
                <h3>{item.title}</h3>

                <p>
                  ₹{(item.price * USD_TO_INR).toFixed(2)}
                </p>

                <div className="quantity-controls">
                  <button
                    onClick={() => onChangeQuantity(item.id, -1)}
                  >
                    -
                  </button>

                  <strong>{item.quantity}</strong>

                  <button
                    onClick={() => onChangeQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => onRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="cart-total">
            <h2>
              Total: ₹{(total * USD_TO_INR).toFixed(2)}
            </h2>

            <button onClick={onCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
