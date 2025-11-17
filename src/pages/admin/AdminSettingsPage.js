import { useState } from 'react';

const AdminSettingsPage = () => {
  const [settings, setSettings] = useState({
    storeName: 'Aurora Collective',
    supportEmail: 'hello@auroracollective.com',
    shippingRate: 12.5,
    lowStockThreshold: 5,
    maintenanceMode: false,
    announcement: 'Free domestic shipping on orders over $200.',
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  return (
    <div className="admin-settings">
      <header className="admin-settings__header">
        <div>
          <h2>Store Settings</h2>
          <p>Configure the storefront experience for customers.</p>
        </div>
        <button type="button" className="button button--primary" onClick={() => alert('Settings saved!')}>
          Save changes
        </button>
      </header>

      <div className="admin-settings__sections">
        <section>
          <h3>Brand</h3>
          <div className="form-grid">
            <label className="form-grid__full">
              <span>Store name</span>
              <input name="storeName" value={settings.storeName} onChange={handleChange} />
            </label>
            <label className="form-grid__full">
              <span>Support email</span>
              <input
                name="supportEmail"
                type="email"
                value={settings.supportEmail}
                onChange={handleChange}
              />
            </label>
            <label className="form-grid__full">
              <span>Announcement banner</span>
              <textarea
                name="announcement"
                value={settings.announcement}
                onChange={handleChange}
              />
            </label>
          </div>
        </section>

        <section>
          <h3>Operations</h3>
          <div className="form-grid">
            <label>
              <span>Flat shipping rate</span>
              <input
                name="shippingRate"
                type="number"
                min="0"
                step="0.5"
                value={settings.shippingRate}
                onChange={handleChange}
              />
            </label>
            <label>
              <span>Low stock threshold</span>
              <input
                name="lowStockThreshold"
                type="number"
                min="0"
                value={settings.lowStockThreshold}
                onChange={handleChange}
              />
            </label>
            <label className="form-grid__checkbox">
              <input
                name="maintenanceMode"
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={handleChange}
              />
              <span>Enable maintenance mode</span>
            </label>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminSettingsPage;

