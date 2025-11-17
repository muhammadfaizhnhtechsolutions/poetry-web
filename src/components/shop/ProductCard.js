import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useStore();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__image">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.featured && <span className="product-card__badge">Featured</span>}
      </Link>
      <div className="product-card__body">
        <div>
          <Link to={`/product/${product.id}`} className="product-card__title">
            {product.name}
          </Link>
          <p className="product-card__category">{product.category}</p>
        </div>
        <div className="product-card__footer">
          <div>
            <span className="product-card__price">${product.price.toFixed(2)}</span>
            <span className="product-card__rating">★ {product.rating.toFixed(1)}</span>
          </div>
          <button type="button" onClick={() => addToCart(product, 1)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;

