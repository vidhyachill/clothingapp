const products = [
  {
    id: 1,
    name: "Classic Black Hoodie",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Premium Denim Jacket",
    price: "₹2,999",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Casual White T-Shirt",
    price: "₹799",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Modern Streetwear Set",
    price: "₹3,499",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop"
  }
];

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <nav className="navbar">
          <h1>StyleHub</h1>
          <ul>
            <li>Home</li>
            <li>Collections</li>
            <li>Men</li>
            <li>Women</li>
            <li>Contact</li>
          </ul>
        </nav>

        <div className="hero-content">
          <h2>Upgrade Your Fashion Game</h2>
          <p>
            Discover trendy outfits, premium collections, and modern streetwear styles.
          </p>
          <button>Shop Now</button>
        </div>
      </header>

      <section className="products">
        <h2>Trending Collections</h2>

        <div className="product-grid">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div className="card-body">
                <h3>{product.name}</h3>
                <p>{product.price}</p>
                <button>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p>© 2026 StyleHub Clothing Store. All rights reserved.</p>
      </footer>
    </div>
  );
}