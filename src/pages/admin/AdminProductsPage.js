import { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { createProduct } from '../../services/productApi';

const emptyProduct = {
  name: '',
  price: '',
  category: 'bags',
  stock: '',
  rating: '',
  featured: false,
  description: '',
  image: '',
  colors: '',
};

const categoryOptions = [
  { value: 'bags', label: 'Bags' },
  { value: 'footwear', label: 'Footwear' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'apparel', label: 'Apparel' },
];

const AdminProductsPage = () => {
  const { state, addProduct, updateProduct, deleteProduct } = useStore();
  const [formValues, setFormValues] = useState(emptyProduct);
  const [editingProductId, setEditingProductId] = useState(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setSuccessMessage('');
    setFormValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!formValues.name.trim() || !formValues.category.trim()) {
      setError('Name and category are required.');
      return;
    }

    if (!formValues.price) {
      setError('Enter a valid price.');
      return;
    }

    if (!formValues.stock) {
      setError('Stock is required.');
      return;
    }

    if (!formValues.colors.trim()) {
      setError('At least one color is required.');
      return;
    }

    setIsSubmitting(true);

    if (editingProductId) {
      updateProduct({
        id: editingProductId,
        ...formValues,
        price: Number(formValues.price) || formValues.price,
        stock: Number(formValues.stock || 0),
        colors: formValues.colors.split(',').map((color) => color.trim()).filter(Boolean),
      });
      setSuccessMessage('Product updated.');
      setIsSubmitting(false);
      setFormValues(emptyProduct);
      setEditingProductId(null);
      return;
    }

    const primaryColor = formValues.colors.split(',').map((color) => color.trim()).filter(Boolean)[0];

    const payload = {
      name: formValues.name.trim(),
      category: formValues.category.toLowerCase(),
      price: String(formValues.price),
      stock: String(formValues.stock),
      rating: formValues.rating ? String(formValues.rating) : undefined,
      image_url: formValues.image ? formValues.image.trim() : undefined,
      description: formValues.description ? formValues.description.trim() : undefined,
      color: primaryColor,
    };

    createProduct(payload)
      .then((createdProduct) => {
        const preparedProduct = {
          id: createdProduct?.id,
          name: createdProduct?.name ?? formValues.name.trim(),
          category: createdProduct?.category
            ? createdProduct.category.charAt(0).toUpperCase() + createdProduct.category.slice(1)
            : formValues.category,
          price: Number(createdProduct?.price ?? formValues.price),
          stock: Number(createdProduct?.stock ?? formValues.stock),
          rating: Number(createdProduct?.rating ?? formValues.rating ?? 4.5),
          featured: formValues.featured,
          description: createdProduct?.description ?? formValues.description,
          image: createdProduct?.image_url ?? formValues.image,
          colors: createdProduct?.color ? [createdProduct.color] : [primaryColor],
        };

        addProduct(preparedProduct);
        setSuccessMessage('Product created via API.');
        setFormValues(emptyProduct);
      })
      .catch((apiError) => {
        const message = apiError.message || 'Failed to create product.';
        setError(message);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const handleEdit = (product) => {
    setEditingProductId(product.id);
    setFormValues({
      name: product.name,
      price: product.price,
      category: product.category?.toLowerCase?.() || 'bags',
      stock: product.stock,
      rating: product.rating,
      featured: product.featured,
      description: product.description,
      image: product.image,
      colors: product.colors?.join(', '),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setFormValues(emptyProduct);
    setEditingProductId(null);
    setError('');
  };

  return (
    <div className="admin-products">
      <section className="admin-products__form">
        <h2>{editingProductId ? 'Edit product' : 'Add new product'}</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            <span>Name</span>
            <input
              name="name"
              value={formValues.name}
              onChange={handleChange}
              placeholder="Product name"
              required
            />
          </label>
          <label>
            <span>Category</span>
            <select
              name="category"
              value={formValues.category}
              onChange={handleChange}
              required
            >
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Price</span>
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={formValues.price}
              onChange={handleChange}
              placeholder="199"
              required
            />
          </label>
          <label>
            <span>Stock</span>
            <input
              name="stock"
              type="number"
              min="0"
              value={formValues.stock}
              onChange={handleChange}
              placeholder="25"
            />
          </label>
          <label>
            <span>Rating</span>
            <input
              name="rating"
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={formValues.rating}
              onChange={handleChange}
            />
          </label>
          <label>
            <span>Image URL</span>
            <input
              name="image"
              value={formValues.image}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
            />
          </label>
          <label className="form-grid__full">
            <span>Description</span>
            <textarea
              name="description"
              value={formValues.description}
              onChange={handleChange}
              placeholder="Tell customers about this product."
              rows={3}
            />
          </label>
          <label className="form-grid__full">
            <span>Colors</span>
            <input
              name="colors"
              value={formValues.colors}
              onChange={handleChange}
              placeholder="Comma separated values (e.g. Black, Olive, Sand)"
              required
            />
          </label>
          <label className="form-grid__checkbox">
            <input
              name="featured"
              type="checkbox"
              checked={formValues.featured}
              onChange={handleChange}
            />
            <span>Feature on home page</span>
          </label>

          {error && <p className="form-error form-grid__full">{error}</p>}
          {successMessage && !editingProductId && (
            <p className="form-grid__full" style={{ color: 'var(--color-success)', fontSize: '0.9rem' }}>
              {successMessage}
            </p>
          )}

          <div className="admin-products__actions form-grid__full">
            <button type="submit" className="button button--primary" disabled={isSubmitting}>
              {isSubmitting ? 'Saving…' : editingProductId ? 'Update product' : 'Add product'}
            </button>
            {editingProductId && (
              <button type="button" className="button button--ghost" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-products__list">
        <h2>Inventory ({state.products.length})</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {state.products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>{product.stock}</td>
                <td>
                  <span className={`badge badge--${product.featured ? 'success' : 'subtle'}`}>
                    {product.featured ? 'Featured' : 'Standard'}
                  </span>
                </td>
                <td className="admin-products__row-actions">
                  <button type="button" onClick={() => handleEdit(product)}>
                    Edit
                  </button>
                  <button type="button" onClick={() => deleteProduct(product.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!state.products.length && (
              <tr>
                <td colSpan={6}>No products in inventory.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default AdminProductsPage;

