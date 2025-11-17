import { useMemo, useState } from 'react';
import ProductGrid from '../components/shop/ProductGrid';
import { useStore } from '../context/StoreContext';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Top Rated' },
];

const ShopPage = () => {
  const { state } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = useMemo(() => {
    const unique = new Set(state.products.map((product) => product.category));
    return ['all', ...unique];
  }, [state.products]);

  const filteredProducts = useMemo(() => {
    let products = [...state.products];

    if (selectedCategory !== 'all') {
      products = products.filter((product) => product.category === selectedCategory);
    }

    if (searchTerm.trim()) {
      const query = searchTerm.trim().toLowerCase();
      products = products.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
      );
    }

    switch (sortBy) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        products.sort((a, b) => b.rating - a.rating);
        break;
      default:
        products.sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));
    }

    return products;
  }, [state.products, selectedCategory, searchTerm, sortBy]);

  return (
    <div className="page shop-page">
      <header className="page__header">
        <h1>Shop the Collection</h1>
        <p>Curated goods designed to go wherever the day takes you.</p>
      </header>

      <div className="filters">
        <div className="filters__row">
          <label htmlFor="search">
            <span className="filters__label">Search</span>
            <input
              id="search"
              type="search"
              placeholder="Search by name or description"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <label htmlFor="category">
            <span className="filters__label">Category</span>
            <select
              id="category"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </label>

          <label htmlFor="sort">
            <span className="filters__label">Sort by</span>
            <select id="sort" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <ProductGrid products={filteredProducts} emptyMessage="No products match your filters." />
    </div>
  );
};

export default ShopPage;

