import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json();
      setProducts(data.products);
    } catch (err) {
      setError('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-state">{error}</div>;

  return (
    <div className="product-list-container">
      <header className="page-header">
        <h1>Product Catalog</h1>
        <p>Discover amazing products</p>
      </header>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.thumbnail} alt={product.title} />
            </div>
            <div className="product-info">
              <h3 className="product-title">{product.title}</h3>
              <p className="product-brand">{product.brand}</p>
              <p className="product-description">
                {product.description.length > 80 
                  ? product.description.substring(0, 80) + '...' 
                  : product.description}
              </p>
              <div className="product-price">
                <span className="current-price">${product.price}</span>
                {product.discountPercentage > 0 && (
                  <span className="discount">-{product.discountPercentage}%</span>
                )}
              </div>
              <Link to={`/product/${product.id}`} className="view-btn">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;