import { NavLink, Outlet } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const adminNavItems = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/settings', label: 'Settings' },
];

const AdminLayout = () => {
  const { state } = useStore();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand__title">Aurora Admin</span>
          <span className="admin-brand__subtitle">Manage your storefront</span>
        </div>
        <nav className="admin-nav">
          {adminNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `admin-nav__link ${isActive ? 'admin-nav__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar__meta">
          <p>
            Products: <strong>{state.products.length}</strong>
          </p>
          <p>
            Orders: <strong>{state.orders.length}</strong>
          </p>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <h1>Store Administration</h1>
            <p>Control inventory, orders, and business settings.</p>
          </div>
          <NavLink to="/" className="admin-header__link">
            Back to Store
          </NavLink>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;

