import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const CartPage = () => {
  const {
    cartItems,
    cartSubtotal,
    cartTax,
    cartTotal,
    taxRate,
    updateCartItem,
    removeFromCart,
    clearCart,
  } = useStore();
  const navigate = useNavigate();

  if (!cartItems.length) {
    return (
      <div className="page cart-page">
        <div className="page__header">
          <h1>Your cart is empty</h1>
          <p>Explore the collection to add items to your cart.</p>
          <Link to="/shop" className="button button--primary">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page cart-page">
      <header className="page__header">
        <h1>Shopping Cart</h1>
        <button type="button" className="button button--ghost" onClick={clearCart}>
          Clear cart
        </button>
      </header>

      <div className="cart">
        <div className="cart__items">
          {cartItems.map((item) => (
            <article key={item.id} className="cart-item">
              <img src={item.product.image} alt={item.product.name} />
              <div className="cart-item__content">
                <div className="cart-item__header">
                  <h2>{item.product.name}</h2>
                  <button
                    type="button"
                    className="cart-item__remove"
                    onClick={() => removeFromCart(item.productId)}
                  >
                    Remove
                  </button>
                </div>
                <p className="cart-item__category">{item.product.category}</p>
                <p className="cart-item__price">${item.product.price.toFixed(2)}</p>
                <div className="cart-item__actions">
                  <div className="quantity-input">
                    <button
                      type="button"
                      onClick={() => updateCartItem(item.productId, item.quantity - 1)}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={item.product.stock}
                      value={item.quantity}
                      onChange={(event) =>
                        updateCartItem(item.productId, Number(event.target.value))}
                    />
                    <button
                      type="button"
                      onClick={() => updateCartItem(item.productId, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item__total">Subtotal: ${item.lineTotal.toFixed(2)}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart__summary">
          <h2>Order Summary</h2>
          <dl>
            <div className="cart__summary-row">
              <dt>Subtotal</dt>
              <dd>${cartSubtotal.toFixed(2)}</dd>
            </div>
            <div className="cart__summary-row">
              <dt>Estimated tax ({(taxRate * 100).toFixed(1)}%)</dt>
              <dd>${cartTax.toFixed(2)}</dd>
            </div>
            <div className="cart__summary-row cart__summary-row--total">
              <dt>Total</dt>
              <dd>${cartTotal.toFixed(2)}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="button button--primary button--block"
            onClick={() => navigate('/checkout')}
          >
            Proceed to checkout
          </button>
          <p className="cart__summary-note">Shipping and discounts are calculated at checkout.</p>
        </aside>
      </div>
    </div>
  );
};

export default CartPage;

