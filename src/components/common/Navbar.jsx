import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  FaHome,
  FaCar,
  FaDollarSign,
  FaMoneyBillWave,
  FaShieldAlt,
  FaWrench,
  FaBuilding,
  FaExchangeAlt,
  FaInfoCircle,
  FaPhone,
  FaHeart,
  FaBell,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaUser,
  FaBolt,
} from 'react-icons/fa';
import logo from '../../assets/logos/logo.png';

const menuItems = [
  { id: 'home', label: 'Home', icon: FaHome, to: '/', submenu: [] },
  { id: 'about', label: 'About', icon: FaInfoCircle, to: '/about', submenu: [] },
  {
    id: 'buy',
    label: 'Buy Cars',
    icon: FaCar,
    to: '/buy-cars/used',
    submenu: [
      { label: 'Buy Used Cars', to: '/buy-cars/used' },
      { label: 'All Cars', to: '/buy-cars/all' },
      { label: 'Popular Brands', to: '/buy-cars/popular' },
      { label: 'Budget Cars', to: '/buy-cars/budget' },
      { label: 'Premium Cars', to: '/buy-cars/premium' },
      { label: 'New Arrivals', to: '/buy-cars/new' },
    ],
  },
  {
    id: 'sell',
    label: 'Sell Car',
    icon: FaDollarSign,
    to: '/sell-car',
    submenu: [
      { label: 'How It Works', to: '/sell-car#how-it-works' },
      { label: 'Instant Valuation', to: '/car-valuation' },
      { label: 'Inspection', to: '/sell-car#inspection' },
      { label: 'Get Offer', to: '/sell-car#get-offer' },
      { label: 'Sell My Car', to: '/sell-car#sell-my-car' },
    ],
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: FaMoneyBillWave,
    to: '/finance',
    submenu: [
      { label: 'Car Loan', to: '/finance/car-loan' },
      { label: 'EMI Calculator', to: '/finance/emi-calculator' },
      { label: 'Loan Against Car', to: '/finance/loan-against-car' },
      { label: 'Credit Score', to: '/finance/credit-score' },
      { label: 'Loan Offers', to: '/finance/loan-offers' },
    ],
  },
  {
    id: 'insurance',
    label: 'Insurance',
    icon: FaShieldAlt,
    to: '/insurance',
    submenu: [
      { label: 'Car Insurance', to: '/insurance/car-insurance' },
      { label: 'Renew Insurance', to: '/insurance/renew' },
      { label: 'Claim Support', to: '/insurance/claim-support' },
      { label: 'Insurance Offers', to: '/insurance/offers' },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    icon: FaWrench,
    to: '/services',
    submenu: [
      { label: 'Our Services', to: '/services' },
      { label: 'Book a Service', to: '/services/booking' },
      { label: 'Track Service', to: '/services/track' },
    ],
  },
  {
    id: 'dealers',
    label: 'Dealers',
    icon: FaBuilding,
    to: '/dealers/find',
    submenu: [
      { label: 'Find Dealers', to: '/dealers/find' },
      { label: 'Trusted Dealers', to: '/dealers/trusted' },
    ],
  },
  {
    id: 'compare',
    label: 'Compare',
    icon: FaExchangeAlt,
    to: '/compare-cars',
    submenu: [
      { label: 'Compare Cars', to: '/compare-cars' },
      { label: 'Comparison List', to: '/compare-cars/comparison-list' },
      { label: 'Recently Compared', to: '/compare-cars/recently-compared' },
    ],
  },
];

const rightMenuItems = [
  { label: 'Wishlist', icon: FaHeart, to: '/wishlist', badge: true },
  { label: 'Notifications', icon: FaBell, to: '/notifications', badge: true },
];

const contactItem = { label: 'Contact', icon: FaPhone, to: '/contact' };

function Navbar() {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileOpenId, setMobileOpenId] = useState(null);
  const [logoError, setLogoError] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mobileMenuRef = useRef(null);
  const location = useLocation();

  const promoMessages = [
    'New cars discounts • free inspection • EMI starting from ₹999/day',
    'Limited offer: upto 20% off on selected premium cars',
    'Book a test drive today and get instant approval support',
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenuId(null);
    setMobileMenuOpen(false);
    setMobileOpenId(null);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenMenuId(null);
        setMobileMenuOpen(false);
        setMobileOpenId(null);
      }
    };

    const onMouseDown = (e) => {
      if (mobileMenuOpen && mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
        setMobileOpenId(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
    };
  }, [mobileMenuOpen]);

  const closeAll = () => {
    setOpenMenuId(null);
    setMobileMenuOpen(false);
    setMobileOpenId(null);
  };

  const MenuItem = ({ item }) => {
    const hasSubmenu = item.submenu.length > 0;
    const open = openMenuId === item.id;

    return (
      <div
        className={`navbar-item ${open ? 'navbar-item--open' : ''}`}
        onMouseEnter={() => hasSubmenu && setOpenMenuId(item.id)}
        onMouseLeave={() => hasSubmenu && setOpenMenuId(null)}
      >
        <NavLink
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `navbar-item-btn ${isActive ? 'navbar-item-btn--active' : ''}`
          }
          onClick={closeAll}
          aria-haspopup={hasSubmenu ? 'menu' : undefined}
          aria-expanded={hasSubmenu ? open : undefined}
          aria-controls={hasSubmenu ? `submenu-${item.id}` : undefined}
        >
          <span>{item.label}</span>
          {hasSubmenu ? <FaChevronDown size={10} aria-hidden="true" /> : null}
        </NavLink>

        {hasSubmenu && (
          <div
            id={`submenu-${item.id}`}
            className="navbar-dropdown"
            role="menu"
            aria-label={`${item.label} submenu`}
          >
            {item.submenu.map((subitem) => (
              <Link
                key={subitem.to}
                to={subitem.to}
                role="menuitem"
                onClick={closeAll}
              >
                {subitem.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }

        .navbar-header {
          position: fixed;
          inset: 0 0 auto 0;
          z-index: 9999;
          width: 100%;
          background: rgba(248, 250, 252, 0.98);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(37, 99, 235, 0.12);
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.08);
          overflow: visible;
        }

        .navbar-promo {
          width: 100%;
          background: linear-gradient(90deg, #ff6b00 0%, #ff8a2b 18%, #f59e0b 38%, #22c55e 62%, #2563eb 82%, #8b5cf6 100%);
          background-size: 220% 220%;
          animation: navbar-promo-shift 8s ease infinite;
          color: #fff;
          border-bottom: 1px solid rgba(255,255,255,0.22);
        }

        .navbar-promo-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0.55rem 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          overflow: hidden;
        }

        .navbar-promo-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.26rem 0.7rem;
          border-radius: 999px;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(8px);
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          box-shadow: 0 6px 16px rgba(15,23,42,0.12);
          animation: navbar-promo-pulse 1.8s ease-in-out infinite;
        }

        .navbar-promo-marquee {
          flex: 1 1 auto;
          min-width: 0;
          overflow: hidden;
        }

        .navbar-promo-track {
          display: flex;
          width: max-content;
          align-items: center;
          gap: 2rem;
          animation: navbar-promo-marquee 16s linear infinite;
        }

        .navbar-promo-slide {
          font-size: 0.84rem;
          font-weight: 700;
          text-shadow: 0 1px 2px rgba(15,23,42,0.2);
          white-space: nowrap;
          padding-right: 0.2rem;
        }

        @keyframes navbar-promo-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .navbar-wrap {
          max-width: 100%;
          margin: 0 auto;
          padding: 0.5rem 1rem;
          overflow: visible;
        }

        .navbar-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          min-height: 80px;
          overflow: visible;
        }

        .navbar-logo-section {
          position: relative;
          flex: 0 0 auto;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: flex-start;
          min-width: auto;
          margin-right: 0.75rem;
          padding: 0.15rem 0 0.15rem 0;
          gap: 0.5rem;
        }

        .navbar-logo-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          position: relative;
          gap: 0.1rem;
        }

        .navbar-brand-text {
          position: static;
          transform: none;
          /* आप इस मान को समायोजित कर सकते हैं ताकि यह लोगो में टेक्स्ट के साथ पूरी तरह से संरेखित हो */
          margin-left: 3.5rem;
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          line-height: 1;
          white-space: nowrap;
          display: inline-block;
          background: linear-gradient(90deg, #ff6b00, #ffb703, #22c55e, #2563eb, #8b5cf6);
          background-size: 300% 300%;
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
          animation: navbar-logo-gradient 6s ease infinite;
        }

        .navbar-right {
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          gap: 0.45rem;
          white-space: nowrap;
          flex-shrink: 0;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .navbar-logo {
          height: 4.6rem;
          width: auto;
          max-width: 100%;
          object-fit: contain;
          display: block;
          flex-shrink: 0;
        }

        @keyframes navbar-logo-gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes navbar-promo-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes navbar-promo-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }

        .navbar-menu {
          flex: 1 1 auto;
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 0.2rem;
          overflow: visible;
        }

        .navbar-item {
          position: relative;
          flex: 0 0 auto;
          overflow: visible;
        }

        .navbar-item-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.48rem 0.64rem;
          border: 0;
          border-radius: 999px;
          background: transparent;
          color: #0f172a;
          font-size: 0.82rem;
          font-weight: 600;
          white-space: nowrap;
          text-decoration: none;
          cursor: pointer;
          transition: 0.18s ease;
        }

        .navbar-item-btn:hover,
        .navbar-item-btn:focus-visible,
        .navbar-item-btn--active {
          background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
          color: #2563eb;
          outline: 2px solid transparent;
          box-shadow: inset 0 0 0 1px rgba(37, 99, 235, 0.12);
        }

        .navbar-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          min-width: 220px;
          background: #ffffff;
          border: 1px solid rgba(148, 163, 184, 0.3);
          border-radius: 18px;
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.14);
          z-index: 10000;
          opacity: 0;
          visibility: hidden;
          transform: translateY(12px);
          transition: transform 0.2s ease, opacity 0.2s ease, visibility 0.2s ease;
          pointer-events: none;
          overflow: hidden;
          backdrop-filter: blur(9px);
        }

        .navbar-item--open .navbar-dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
          pointer-events: auto;
        }

        .navbar-item--open > .navbar-item-btn {
          background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
          color: #2563eb;
          box-shadow: inset 0 0 0 1px rgba(37, 99, 235, 0.12);
        }

        .navbar-item--open .navbar-item-btn svg {
          transform: rotate(180deg);
        }

        .navbar-dropdown a {
          display: block;
          padding: 0.9rem 1.05rem;
          text-decoration: none;
          color: #334155;
          font-size: 0.92rem;
          font-weight: 600;
          transition: background 0.18s ease, color 0.18s ease, transform 0.18s ease;
        }

        .navbar-dropdown a:hover,
        .navbar-dropdown a:focus-visible {
          background: linear-gradient(90deg, #eff6ff 0%, #f8fbff 100%);
          color: #2563eb;
          transform: translateX(4px);
          outline: none;
        }

        .navbar-dropdown--mobile {
          position: static;
          top: auto;
          left: auto;
          min-width: auto;
          border: none;
          box-shadow: none;
          transform: none;
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          background: transparent;
          border-radius: 0;
          padding-left: 0.5rem;
          margin-top: 0.35rem;
        }

        .navbar-dropdown--mobile a {
          padding-left: 1.5rem;
          color: #334155;
        }

        .navbar-right {
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          gap: 0.45rem;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .navbar-right-icons,
        .navbar-right-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
          white-space: nowrap;
        }

        .navbar-icon-btn {
          width: 2.15rem;
          height: 2.15rem;
          border-radius: 999px;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          color: #475569;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          flex: 0 0 auto;
          min-width: 2.15rem;
          min-height: 2.15rem;
        }

        .navbar-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.46rem 0.85rem;
          border-radius: 8px;
          text-decoration: none;
          font-size: 0.84rem;
          font-weight: 600;
          white-space: nowrap;
          flex: 0 0 auto;
        }

        .navbar-btn-outline {
          border: 1px solid #cbd5e1;
          color: #2563eb;
          background: #fff;
        }

        .navbar-btn-primary {
          background: linear-gradient(135deg, #ff6b00 0%, #ff8a2b 100%);
          color: #fff;
        }

        .navbar-mobile-toggle {
          display: none;
          border: 0;
          background: transparent;
          color: #0f172a;
          padding: 0.35rem;
          flex-shrink: 0;
        }

        .navbar-item-btn:focus-visible,
        .navbar-icon-btn:focus-visible,
        .navbar-btn:focus-visible,
        .navbar-mobile-toggle:focus-visible {
          outline: 2px solid #2563eb;
          outline-offset: 2px;
        }

        @media (max-width: 1280px) {
          .navbar-logo-section { min-width: 160px; }
          .navbar-logo { height: 4.2rem; }
          .navbar-item-btn { padding: 0.4rem 0.48rem; font-size: 0.75rem; }
          .navbar-right { gap: 0.35rem; }
          .navbar-right-actions { gap: 0.35rem; }
        }

        @media (max-width: 1100px) {
          .navbar-menu { gap: 0.08rem; }
          .navbar-item-btn { padding: 0.36rem 0.42rem; font-size: 0.72rem; }
        }

        @media (max-width: 1024px) {
          .navbar-row { flex-wrap: wrap; align-items: center; }
          .navbar-logo-section { min-width: auto; margin-right: 0; padding-left: 0.5rem; }
          .navbar-menu { display: none; width: 100%; }
          .navbar-right { width: 100%; justify-content: space-between; padding: 0 0.5rem; }
          .navbar-mobile-toggle { display: inline-flex; align-items: center; justify-content: center; }
          .navbar-logo { height: 3.8rem; }
        }

        @media (max-width: 640px) {
          .navbar-wrap { padding: 0.35rem 0.65rem; }
          .navbar-row { min-height: 66px; }
          .navbar-logo { height: 3rem; }
          .navbar-logo-section { padding-left: 0.4rem; min-width: 130px; }
          .navbar-item-btn { padding: 0.3rem 0.42rem; font-size: 0.68rem; }
          .navbar-btn { padding: 0.38rem 0.7rem; font-size: 0.78rem; }
          .navbar-right { gap: 0.25rem; }
          .navbar-mobile-toggle { padding: 0.25rem; }
          .navbar-promo-inner { padding: 0.5rem 0.65rem; gap: 0.45rem; }
          .navbar-promo-text { font-size: 0.74rem; white-space: normal; text-align: center; }
        }
      `}</style>

      <header className={`navbar-header ${scrolled ? 'navbar-header--shrink' : ''}`}>
        <div className="navbar-promo">
          <div className="navbar-promo-inner">
            <span className="navbar-promo-badge">
              <FaBolt size={10} /> Live Offers
            </span>
            <div className="navbar-promo-marquee">
              <div className="navbar-promo-track">
                {promoMessages.concat(promoMessages).map((message, index) => (
                  <span key={`${message}-${index}`} className="navbar-promo-slide">
                    {message}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="navbar-wrap">
          <div className="navbar-row">
            <Link to="/" className="navbar-logo-section" aria-label="Go to home">
              <div className="navbar-logo-content">
                {!logoError ? (
                  <img
                    src={logo}
                    alt="Logo"
                    className="navbar-logo"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <div className="navbar-btn navbar-btn-outline">Cars24</div>
                )}
                <div className="navbar-brand-text">Shree Mahadev Motors</div>
              </div>
            </Link>

            <nav className="navbar-menu" aria-label="Primary">
              {menuItems.map((item) => (
                <MenuItem key={item.id} item={item} />
              ))}
            </nav>

            <div className="navbar-right">
              <div className="navbar-right-icons">
                {rightMenuItems.map((item) => (
                  <Link key={item.to} to={item.to} className="navbar-icon-btn" aria-label={item.label}>
                    <item.icon size={16} />
                  </Link>
                ))}
              </div>

              <div className="navbar-right-actions">
                <Link
                  to={contactItem.to}
                  className="navbar-btn navbar-btn-outline hidden lg:inline-flex"
                  onClick={closeAll}
                >
                  <contactItem.icon size={12} />
                  <span>{contactItem.label}</span>
                </Link>

                <Link
                  to="/login"
                  className="navbar-btn navbar-btn-outline hidden lg:inline-flex"
                  onClick={closeAll}
                >
                  <FaUser size={12} />
                  <span>Login</span>
                </Link>

                <Link
                  to="/sell-car"
                  className="navbar-btn navbar-btn-primary hidden lg:inline-flex"
                  onClick={closeAll}
                >
                  <span>Sell Car</span>
                </Link>
              </div>

              <button
                type="button"
                className="navbar-mobile-toggle lg:hidden"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                {mobileMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div
              id="mobile-menu"
              ref={mobileMenuRef}
              className="lg:hidden mt-2 pt-2 border-t border-slate-100 max-h-[calc(100vh-100px)] overflow-y-auto"
              role="navigation"
              aria-label="Mobile primary"
            >
              {menuItems.map((item) => {
                const hasSubmenu = item.submenu.length > 0;
                const open = mobileOpenId === item.id;

                return (
                  <div key={item.id} className="mb-1">
                    <div className="flex items-center gap-2">
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `w-full navbar-item-btn justify-start py-2.5 px-3 rounded-md ${
                            isActive ? 'navbar-item-btn--active' : ''
                          }`
                        }
                        onClick={closeAll}
                        aria-haspopup={hasSubmenu ? 'menu' : undefined}
                        aria-expanded={hasSubmenu ? open : undefined}
                        aria-controls={hasSubmenu ? `mobile-submenu-${item.id}` : undefined}
                      >
                        <span>{item.label}</span>
                      </NavLink>

                      {hasSubmenu && (
                        <button
                          type="button"
                          className="navbar-item-btn"
                          aria-label={`${item.label} submenu`}
                          aria-expanded={open}
                          aria-controls={`mobile-submenu-${item.id}`}
                          onClick={() => setMobileOpenId(open ? null : item.id)}
                        >
                          <FaChevronDown size={10} aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    {hasSubmenu && open && (
                      <div
                        id={`mobile-submenu-${item.id}`}
                        className="navbar-dropdown navbar-dropdown--mobile static mt-1"
                        role="menu"
                        aria-label={`${item.label} submenu`}
                      >
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.to}
                            to={subitem.to}
                            role="menuitem"
                            className="block px-4 py-2 text-slate-600 hover:text-blue-600"
                            onClick={closeAll}
                          >
                            {subitem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="mt-4 pt-4 border-t border-slate-200 px-3 space-y-3 pb-4">
                <Link
                  to="/sell-car"
                  className="block w-full text-center navbar-btn navbar-btn-primary"
                  onClick={closeAll}
                >
                  Sell Car
                </Link>
                <Link
                  to="/login"
                  className="block w-full text-center navbar-btn navbar-btn-outline"
                  onClick={closeAll}
                >
                  Login / Register
                </Link>
                <Link
                  to="/contact"
                  className="block w-full text-center navbar-btn navbar-btn-outline"
                  onClick={closeAll}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}

export default Navbar;