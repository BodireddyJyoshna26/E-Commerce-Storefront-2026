
function ProductDetails({ product, onAddToCart }) {
  const USD_TO_INR = 90;

  if (!product) {
    return null;
  }

  return (
    <div className="product-details">
      <img
        src={product.image}
        alt={product.title}
        width="200"
      />

      <h2>{product.title}</h2>

      <p>{product.description}</p>

      <h3>
        Price: ₹{(product.price * USD_TO_INR).toFixed(2)}
      </h3>

      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetails;
