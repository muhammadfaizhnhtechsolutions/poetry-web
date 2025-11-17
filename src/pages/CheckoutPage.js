import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const initialFormState = {
  name: '',
  email: '',
  address: '',
  city: '',
  region: '',
  postalCode: '',
  notes: '',
};

const generateOrderId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `o-${crypto.randomUUID()}`;
  }
  return `o-${Math.random().toString(36).slice(2, 10)}`;
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartSubtotal, cartTax, cartTotal, clearCart, placeOrder } = useStore();
  const [formValues, setFormValues] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!cartItems.length) {
      navigate('/cart');
    }
  }, [cartItems.length, navigate]);

  const summaryItems = useMemo(
    () =>
      cartItems.map((item) => ({
        id: item.id,
        name: item.product.name,
        quantity: item.quantity,
        total: item.lineTotal,
      })),
    [cartItems]
  );

  const validate = () => {
    const validationErrors = {};
    if (!formValues.name.trim()) validationErrors.name = 'Name is required.';
    if (!formValues.email.trim()) {
      validationErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      validationErrors.email = 'Enter a valid email address.';
    }
    if (!formValues.address.trim()) validationErrors.address = 'Address is required.';
    if (!formValues.city.trim()) validationErrors.city = 'City is required.';
    if (!formValues.region.trim()) validationErrors.region = 'State / region is required.';
    if (!formValues.postalCode.trim()) validationErrors.postalCode = 'Postal code is required.';
    return validationErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      return;
    }

    setIsSubmitting(true);
    const orderId = generateOrderId();

    placeOrder({
      id: orderId,
      subtotal: cartSubtotal,
      tax: cartTax,
      total: cartTotal,
      items: cartItems.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      })),
      customer: {
        name: formValues.name.trim(),
        email: formValues.email.trim(),
        address: `${formValues.address.trim()}, ${formValues.city.trim()}, ${formValues.region.trim()} ${formValues.postalCode.trim()}`,
        notes: formValues.notes.trim(),
      },
    });

    clearCart();
    setFormValues(initialFormState);
    navigate(`/order/${orderId}`, {
      state: {
        subtotal: cartSubtotal,
        tax: cartTax,
        total: cartTotal,
        items: summaryItems,
        customer: formValues,
      },
      replace: true,
    });
  };

  return (
    <div className="page checkout-page">
      <header className="page__header">
        <h1>Checkout</h1>
        <p>Please provide your shipping details to complete your order.</p>
      </header>

      <div className="checkout">
        <form className="checkout__form" onSubmit={handleSubmit} noValidate>
          <h2>Shipping Information</h2>
          <div className="form-grid">
            <label>
              <span>Full name</span>
              <input
                name="name"
                value={formValues.name}
                onChange={handleChange}
                placeholder="Jordan Smith"
                required
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </label>
            <label>
              <span>Email address</span>
              <input
                name="email"
                type="email"
                value={formValues.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </label>
            <label className="form-grid__full">
              <span>Street address</span>
              <input
                name="address"
                value={formValues.address}
                onChange={handleChange}
                placeholder="120 Market Street"
                required
              />
              {errors.address && <span className="form-error">{errors.address}</span>}
            </label>
            <label>
              <span>City</span>
              <input
                name="city"
                value={formValues.city}
                onChange={handleChange}
                placeholder="San Francisco"
                required
              />
              {errors.city && <span className="form-error">{errors.city}</span>}
            </label>
            <label>
              <span>State / Region</span>
              <input
                name="region"
                value={formValues.region}
                onChange={handleChange}
                placeholder="CA"
                required
              />
              {errors.region && <span className="form-error">{errors.region}</span>}
            </label>
            <label>
              <span>Postal code</span>
              <input
                name="postalCode"
                value={formValues.postalCode}
                onChange={handleChange}
                placeholder="94103"
                required
              />
              {errors.postalCode && <span className="form-error">{errors.postalCode}</span>}
            </label>
            <label className="form-grid__full">
              <span>Order notes (optional)</span>
              <textarea
                name="notes"
                value={formValues.notes}
                onChange={handleChange}
                placeholder="Delivery instructions, gift messages, etc."
              />
            </label>
          </div>

          <button type="submit" className="button button--primary button--block" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Place order'}
          </button>
        </form>

        <aside className="checkout__summary">
          <h2>Order Summary</h2>
          <ul>
            {summaryItems.map((item) => (
              <li key={item.id}>
                <span>{item.name}</span>
                <span>
                  {item.quantity} × ${item.total.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>${cartSubtotal.toFixed(2)}</dd>
            </div>
            <div>
              <dt>Tax</dt>
              <dd>${cartTax.toFixed(2)}</dd>
            </div>
            <div className="checkout__total">
              <dt>Total</dt>
              <dd>${cartTotal.toFixed(2)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;

