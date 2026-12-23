
import { useEffect, useState } from "react";
import "./App.css";

import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";

function App() {
  const USD_TO_INR = 90;

  const [products, setProducts] = useState([]);

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);

  // SUCCESS NOTIFICATION
  const [message, setMessage] = useState("");

  // FETCH PRODUCTS
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.log(error));
  }, []);

  // SAVE CART IN LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ADD TO CART
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });

    setMessage("Product added to cart successfully! ❤️");
    setSelectedProduct(null);

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  // CHANGE QUANTITY
  const changeQuantity = (id, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE FROM CART
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // SEARCH, CATEGORY AND SORT
  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "all" ? true : product.category === category
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  // CART COUNT
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // PLACE ORDER
  const placeOrder = () => {
    setCart([]);
    localStorage.removeItem("cart");
    setShowCheckout(false);
    setShowOrderSuccess(true);
  };

  // ORDER SUCCESS PAGE
  if (showOrderSuccess) {
    return (
      <OrderSuccess
        onContinue={() => {
          setShowOrderSuccess(false);
          setShowCart(false);
        }}
      />
    );
  }

  // CHECKOUT PAGE
  if (showCheckout) {
    return (
      <Checkout
        cart={cart}
        onBack={() => setShowCheckout(false)}
        onPlaceOrder={placeOrder}
      />
    );
  }

  // CART PAGE
  if (showCart) {
    return (
      <Cart
        cart={cart}
        onChangeQuantity={changeQuantity}
        onRemove={removeFromCart}
        onClose={() => setShowCart(false)}
        onCheckout={() => setShowCheckout(true)}
      />
    );
  }

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <h1>🛍️ ShopEase</h1>

        <button onClick={() => setShowCart(true)}>
          🛒 Cart ({cartCount})
        </button>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <h2>Discover Your Style</h2>

        <p>
          Find amazing products at amazing prices.
          Shop smarter, shop easier with ShopEase!
        </p>

        <button
          onClick={() =>
            document.getElementById("products")?.scrollIntoView({
              behavior: "smooth",
            })
          }
        >
          Explore Products →
        </button>
      </section>

      {/* PRODUCTS SECTION */}
      <main className="container" id="products">

        {/* SUCCESS NOTIFICATION */}
        {message && (
          <div className="success-message">
            ✅ {message}
          </div>
        )}

        <h2>Explore Our Collection ✨</h2>

        <p className="section-description">
          Find your favourite products from our collection.
        </p>

        {/* SEARCH AND FILTER */}
        <div className="filters">

          <input
            type="text"
            placeholder="🔍 Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>

            {[...new Set(products.map((p) => p.category))].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

        </div>

        {/* PRODUCT DETAILS */}
        {selectedProduct ? (
          <ProductDetails
            product={selectedProduct}
            onAddToCart={addToCart}
          />
        ) : products.length === 0 ? (
          <p className="message">Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <p className="message">
            No products found. Try another search.
          </p>
        ) : (
          <div className="product-list">

            {filteredProducts.map((product) => (
              <div
                className="product-card"
                key={product.id}
                onClick={() => setSelectedProduct(product)}
              >
                <img
                  src={product.image}
                  alt={product.title}
                />

                <h3>{product.title}</h3>

                <p className="price">
                  ₹{(product.price * USD_TO_INR).toFixed(2)}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                >
                  Add to Cart 🛒
                </button>

              </div>
            ))}

          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer>
        <h2>🛍️ ShopEase</h2>
        <p>Your happiness is our priority.</p>
        <p>© 2026 ShopEase. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
