import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/stories', label: 'Stories', disabled: true },
  { to: '/about', label: 'About', disabled: true },
];

const Header = () => {
  const { cartQuantity } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__inner">
        <button
          type="button"
          className="header__menu-button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
        <Link className="header__brand" to="/">
          Aurora Collective
        </Link>
        <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
          {navLinks.map((item) =>
            item.disabled ? (
              <span key={item.label} className="header__link header__link--disabled">
                {item.label}
              </span>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `header__link ${isActive ? 'header__link--active' : ''}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>
        <div className="header__actions">
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `header__cart ${isActive ? 'header__cart--active' : ''}`
            }
            onClick={() => setIsMenuOpen(false)}
          >
            <span>Cart</span>
            {cartQuantity > 0 && <span className="header__cart-count">{cartQuantity}</span>}
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `header__admin-link ${isActive ? 'header__admin-link--active' : ''}`
            }
            onClick={() => setIsMenuOpen(false)}
          >
            Admin
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Header;

