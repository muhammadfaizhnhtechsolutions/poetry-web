import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { state } = useStore();

  const order =
    state.orders.find((item) => item.id === orderId) ||
    (location.state
      ? {
          id: orderId,
          subtotal: location.state.subtotal,
          tax: location.state.tax,
          total: location.state.total,
          items: location.state.items,
          customer: location.state.customer,
        }
      : null);

  if (!order) {
    return (
      <div className="page confirmation-page">
        <div className="page__header">
          <h1>Order not found</h1>
          <p>The order confirmation could not be located.</p>
          <button type="button" className="button button--primary" onClick={() => navigate('/')}>
            Return home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page confirmation-page">
      <header className="page__header">
        <h1>Thank you for your order!</h1>
        <p>Order #{order.id}</p>
        <p>We&apos;ve sent a receipt to {order.customer?.email}.</p>
        <div className="confirmation-actions">
          <button type="button" className="button button--ghost" onClick={() => navigate('/shop')}>
            Continue shopping
          </button>
          <button type="button" className="button button--primary" onClick={() => navigate('/')}>
            Back to home
          </button>
        </div>
      </header>

      <section className="confirmation-details">
        <div>
          <h2>Shipping to</h2>
          <p>{order.customer?.name}</p>
          <p>{order.customer?.address}</p>
        </div>
        <div>
          <h2>Order summary</h2>
          <ul>
            {order.items?.map((item) => (
              <li key={`${item.productId}-${item.name}`}>
                <span>{item.name}</span>
                <span>
                  {item.quantity} × ${item.price.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>${order.subtotal.toFixed(2)}</dd>
            </div>
            <div>
              <dt>Tax</dt>
              <dd>${order.tax.toFixed(2)}</dd>
            </div>
            <div className="confirmation-total">
              <dt>Total</dt>
              <dd>${order.total.toFixed(2)}</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
};

export default OrderConfirmationPage;

