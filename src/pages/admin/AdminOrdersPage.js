import { useMemo, useState } from 'react';
import { useStore } from '../../context/StoreContext';

const statusOptions = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];

const AdminOrdersPage = () => {
  const { state, updateOrderStatus } = useStore();
  const [selectedStatus, setSelectedStatus] = useState('all');

  const filteredOrders = useMemo(() => {
    if (selectedStatus === 'all') {
      return state.orders;
    }
    return state.orders.filter((order) => order.status === selectedStatus);
  }, [selectedStatus, state.orders]);

  return (
    <div className="admin-orders">
      <header className="admin-orders__header">
        <div>
          <h2>Orders ({filteredOrders.length})</h2>
          <p>Track fulfillment and update status as orders move through the pipeline.</p>
        </div>
        <label>
          <span>Status</span>
          <select value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)}>
            <option value="all">All statuses</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </header>

      <div className="admin-orders__list">
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td>
                  <strong>#{order.id}</strong>
                  <br />
                  <span>{new Date(order.createdAt).toLocaleString()}</span>
                </td>
                <td>
                  <p>{order.customer?.name}</p>
                  <span>{order.customer?.email}</span>
                </td>
                <td>
                  <ul>
                    {order.items?.map((item) => (
                      <li key={`${order.id}-${item.productId}`}>
                        {item.quantity} × {item.name}
                      </li>
                    ))}
                  </ul>
                </td>
                <td>${order.total.toFixed(2)}</td>
                <td>
                  <select
                    value={order.status}
                    onChange={(event) => updateOrderStatus(order.id, event.target.value)}
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <span className={`badge badge--${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
            {!filteredOrders.length && (
              <tr>
                <td colSpan={6}>No orders to show for this filter.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrdersPage;

