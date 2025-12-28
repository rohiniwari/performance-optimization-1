
function ProductList({ products, onProductSelect }) {
  console.log("ProductList rendered");

  return (
    <div className="product-section">
      <h3>Available Products</h3>
      <div className="product-grid">
        {products.slice(0, 8).map((product) => (
          <div className="product-card" key={product.id}>
            <h4>{product.name}</h4>
            <p className="product-price">₹{product.price}</p>
            <button onClick={() => onProductSelect(product)}>Select</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
