
import { useState, useMemo, useCallback } from "react";
import ProductList from "./ProductList";

const productsData = Array.from({ length: 10000 }, (_, index) => ({
  id: index + 1,
  name: `Product ${index + 1}`,
  price: Math.floor(Math.random() * 100) + 1,
}));

function App() {
  const [counter, setCounter] = useState(0);
  const [products] = useState(productsData);

  const totalPrice = useMemo(() => {
    console.log("Calculating total price...");
    return products.reduce((sum, product) => sum + product.price, 0);
  }, [products]);

  const handleProductSelect = useCallback((product) => {
    alert(`Selected: ${product.name} - ₹${product.price}`);
  }, []);

  return (
    <div className="container">
      <header className="header">
        <h1>🛒 Product Dashboard</h1>
        <p>React Performance Optimization Demo</p>
      </header>

      <div className="summary-card">
        <h2>Total Price</h2>
        <p className="price">₹{totalPrice}</p>
      </div>

      <button className="counter-btn" onClick={() => setCounter(counter + 1)}>
        Increment Counter ({counter})
      </button>

      <ProductList products={products} onProductSelect={handleProductSelect} />
    </div>
  );
}

export default App;
