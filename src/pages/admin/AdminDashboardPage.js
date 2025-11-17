import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const AdminDashboardPage = () => {
  const { state, totalRevenue, recentOrders, topProducts } = useStore();

  const metrics = useMemo(() => {
    const totalOrders = state.orders.length;
    const averageOrderValue = totalOrders ? totalRevenue / totalOrders : 0;
    const inventoryValue = state.products.reduce(
      (sum, product) => sum + product.price * product.stock,
      0
    );

    return [
      {
        label: 'Total Revenue',
        value: `$${totalRevenue.toFixed(2)}`,
        helper: 'Lifetime since launch',
      },
      {
        label: 'Orders',
        value: totalOrders,
        helper: 'All time orders',
      },
      {
        label: 'Avg. Order Value',
        value: `$${averageOrderValue.toFixed(2)}`,
        helper: 'Revenue / orders',
      },
      {
        label: 'Inventory Value',
        value: `$${inventoryValue.toFixed(2)}`,
        helper: 'Retail value of stock',
      },
    ];
  }, [state.orders.length, state.products, totalRevenue]);

  return (
    <div className="admin-dashboard">
      <section className="admin-dashboard__metrics">
        {metrics.map((metric) => (
          <article key={metric.label}>
            <h3>{metric.label}</h3>
            <p>{metric.value}</p>
            <span>{metric.helper}</span>
          </article>
        ))}
      </section>

      <section className="admin-dashboard__panels">
        <div>
          <header>
            <h2>Recent Orders</h2>
            <Link to="/admin/orders">View all</Link>
          </header>
          <ul>
            {recentOrders.map((order) => (
              <li key={order.id}>
                <div>
                  <p>Order #{order.id}</p>
                  <span>{new Date(order.createdAt).toLocaleString()}</span>
                </div>
                <div>
                  <span>${order.total.toFixed(2)}</span>
                  <span className={`badge badge--${order.status.toLowerCase()}`}>{order.status}</span>
                </div>
              </li>
            ))}
            {!recentOrders.length && <li>No orders yet.</li>}
          </ul>
        </div>

        <div>
          <header>
            <h2>Top Products</h2>
            <Link to="/admin/products">Manage products</Link>
          </header>
          <ul>
            {topProducts.map((product) => (
              <li key={product.id}>
                <div>
                  <p>{product.name}</p>
                  <span>{product.category}</span>
                </div>
                <div>
                  <span>{product.orderQuantity} sold</span>
                  <span>${product.price.toFixed(2)}</span>
                </div>
              </li>
            ))}
            {!topProducts.length && <li>No sales data available.</li>}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardPage;

