import ProductCard from './ProductCard';

const ProductGrid = ({ products, emptyMessage = 'No products found.' }) => {
  if (!products.length) {
    return <p className="product-grid__empty">{emptyMessage}</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;

