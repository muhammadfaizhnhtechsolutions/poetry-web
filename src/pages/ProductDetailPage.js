import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductGrid from '../components/shop/ProductGrid';
import { useStore } from '../context/StoreContext';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { state, addToCart } = useStore();
  const [quantity, setQuantity] = useState(1);

  const product = state.products.find((item) => item.id === productId);

  const relatedProducts = useMemo(() => {
    if (!product) {
      return [];
    }
    return state.products
      .filter((item) => item.id !== product.id && item.category === product.category)
      .slice(0, 3);
  }, [product, state.products]);

  if (!product) {
    return (
      <div className="page product-page">
        <div className="page__header">
          <h1>Product not found</h1>
          <p>The product you are looking for could not be located.</p>
          <button type="button" className="button button--primary" onClick={() => navigate('/shop')}>
            Back to shop
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="page product-page">
      <div className="product-detail">
        <div className="product-detail__media">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail__info">
          <p className="product-detail__category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-detail__price">${product.price.toFixed(2)}</p>
          <p className="product-detail__rating">★ {product.rating.toFixed(1)} / 5</p>
          <p className="product-detail__description">{product.description}</p>

          <div className="product-detail__options">
            <div>
              <span className="product-detail__label">Color</span>
              <div className="product-detail__colors">
                {product.colors?.map((color) => (
                  <span key={color}>{color}</span>
                ))}
              </div>
            </div>
            <div>
              <span className="product-detail__label">Quantity</span>
              <div className="quantity-input">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <input
                  type="number"
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(event) =>
                    setQuantity(Math.max(1, Math.min(product.stock, Number(event.target.value))))}
                />
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.min(product.stock, prev + 1))}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <button type="button" className="button button--primary" onClick={handleAddToCart}>
            Add to cart
          </button>
          <p className="product-detail__stock">
            {product.stock > 0 ? `${product.stock} pieces in stock` : 'Out of stock'}
          </p>
        </div>
      </div>

      <section className="section">
        <header className="section__header">
          <h2>More from this category</h2>
        </header>
        <ProductGrid
          products={relatedProducts}
          emptyMessage="You have reached the only product in this category for now."
        />
      </section>
    </div>
  );
};

export default ProductDetailPage;

