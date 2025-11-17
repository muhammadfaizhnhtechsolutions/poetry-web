import { Link } from 'react-router-dom';
import ProductGrid from '../components/shop/ProductGrid';
import { useStore } from '../context/StoreContext';

const HomePage = () => {
  const { state, topProducts } = useStore();
  const featuredProducts = state.products.filter((product) => product.featured);

  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">Winter Capsule 2025</p>
          <h1>Elevated essentials for intentional living.</h1>
          <p className="hero__description">
            Discover artisan-made goods crafted with sustainable materials and designed to carry
            you from weekday commute to weekend escape.
          </p>
          <div className="hero__actions">
            <Link to="/shop" className="button button--primary">
              Shop Collection
            </Link>
            <Link to="/admin" className="button button--ghost">
              Manage Store
            </Link>
          </div>
        </div>
        <div className="hero__media" role="presentation" />
      </section>

      <section className="section">
        <header className="section__header">
          <h2>Featured Releases</h2>
          <Link to="/shop">View all</Link>
        </header>
        <ProductGrid products={featuredProducts} emptyMessage="New releases arriving soon." />
      </section>

      <section className="section">
        <header className="section__header">
          <h2>All Products</h2>
          <p>Browse the full collection curated by Aurora Collective.</p>
        </header>
        <ProductGrid
          products={state.products}
          emptyMessage="No products available yet. Add items from the admin panel to get started."
        />
      </section>

      <section className="section">
        <header className="section__header">
          <h2>Top Performing</h2>
          <p>Based on recent orders in the last 30 days.</p>
        </header>
        <ProductGrid
          products={topProducts.map(({ id, orderQuantity, ...product }) => ({
            id,
            orderQuantity,
            ...product,
          }))}
          emptyMessage="No sales data yet. Promote your products to start tracking performance."
        />
      </section>

      <section className="section section--alt">
        <div className="section__content">
          <h3>Crafted with Purpose</h3>
          <p>
            Aurora Collective partners with a global network of makers who share our commitment to
            responsible sourcing and long lasting design. Our products are built to accompany your
            journey, wherever it leads.
          </p>
          <Link to="/about" className="button button--ghost" aria-disabled="true">
            Learn about our process
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

