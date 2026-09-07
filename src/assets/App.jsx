import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
const products = [
  {
    id: 1,
    name: "Women's Cotton Kurti",
    category: "Women",
    price: 499,
    discount: 30,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500"
  },
  {
    id: 2,
    name: "Men's Casual Shirt",
    category: "Men",
    price: 699,
    discount: 25,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500"
  },
  {
    id: 3,
    name: "Women's Handbag",
    category: "Bags",
    price: 399,
    discount: 40,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
  },
  {
    id: 4,
    name: "Sports Shoes",
    category: "Footwear",
    price: 899,
    discount: 35,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 5,
    name: "Women's Saree",
    category: "Women",
    price: 799,
    discount: 20,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500"
  },
  {
    id: 6,
    name: "Men's Jeans",
    category: "Men",
    price: 899,
    discount: 30,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
  },
  {
    id: 7,
    name: "Ladies Sandals",
    category: "Footwear",
    price: 499,
    discount: 35,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500"
  },
  {
    id: 8,
    name: "Beauty Makeup Kit",
    category: "Beauty",
    price: 599,
    discount: 45,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500"
  }
];
function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">meesho</Link>

      <input
        className="search"
        placeholder="Search for products"
      />

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/wishlist">❤️ Wishlist</Link>
        <Link to="/cart">🛒 Cart ({cartCount})</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

function ProductCard({ product, addToCart, addToWishlist }) {
  return (
    <div className="product-card">

      <img src={product.image} alt={product.name} />

      <div className="product-info">
        <h3>{product.name}</h3>

        <p className="category">{product.category}</p>

        <div>
          <span className="price">₹{product.price}</span>
          <span className="discount">
            {product.discount}% OFF
          </span>
        </div>

        <p>⭐ {product.rating}</p>

        <div className="buttons">
          <button
            onClick={() => addToCart(product)}
            className="cart-btn"
          >
            Add to Cart
          </button>

          <button
            onClick={() => addToWishlist(product)}
            className="wish-btn"
          >
            ❤️
          </button>
        </div>

      </div>
    </div>
  );
}

function Home({ addToCart, addToWishlist }) {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Online Shopping Made Easy</h1>
          <p>Discover amazing products at affordable prices.</p>
          <Link to="/products">
            <button>Shop Now</button>
          </Link>
        </div>
      </section>

      <h2 className="section-title">Popular Products</h2>

      <div className="product-grid">
        {products.slice(0, 4).map(product => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            addToWishlist={addToWishlist}
          />
        ))}
      </div>
    </>
  );
}

function Products({ addToCart, addToWishlist }) {
  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? products
      : products.filter(p => p.category === category);

  return (
    <div className="page">

      <h2>All Products</h2>

      <div className="categories">
        {["All", "Women", "Men", "Bags", "Footwear", "Beauty"].map(
          item => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "active" : ""}
            >
              {item}
            </button>
          )
        )}
      </div>

      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            addToWishlist={addToWishlist}
          />
        ))}
      </div>

    </div>
  );
}

function Cart({ cart, setCart }) {

  const increase = (id) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const remove = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="page">

      <h2>🛒 Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="empty">
          <h3>Your cart is empty</h3>
          <Link to="/products">Continue Shopping</Link>
        </div>
      ) : (
        <>
          {cart.map(item => (
            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <div className="quantity">
                  <button onClick={() => decrease(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increase(item.id)}>
                    +
                  </button>
                </div>

                <button
                  className="remove"
                  onClick={() => remove(item.id)}
                >
                  Remove
                </button>
              </div>

            </div>
          ))}

          <div className="total">
            <h2>Total: ₹{total}</h2>

            <button className="checkout">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}

    </div>
  );
}

function Wishlist({ wishlist, addToCart }) {
  return (
    <div className="page">

      <h2>❤️ My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p>No products in wishlist.</p>
      ) : (
        <div className="product-grid">
          {wishlist.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              addToWishlist={() => {}}
            />
          ))}
        </div>
      )}

    </div>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    alert("Login successful!");
  };

  return (
    <div className="login">

      <h2>Login</h2>

      <form onSubmit={login}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );
}

function App() {

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (product) => {

    const existing = cart.find(
      item => item.id === product.id
    );

    if (existing) {

      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );

    } else {

      setCart([
        ...cart,
        {
          ...product,
          quantity: 1
        }
      ]);

    }

    alert("Product added to cart!");
  };

  const addToWishlist = (product) => {

    if (!wishlist.some(item => item.id === product.id)) {

      setWishlist([
        ...wishlist,
        product
      ]);

      alert("Added to wishlist!");

    } else {

      alert("Already in wishlist!");

    }
  };

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      <Navbar cartCount={cartCount} />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route
          path="/products"
          element={
            <Products
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              addToCart={addToCart}
            />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

      </Routes>

      <footer>
        <p>© 2026 Meesho Clone | React.js Mini Project</p>
      </footer>
    </>
  );
}

export default App;