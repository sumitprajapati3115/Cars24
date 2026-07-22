import { Link } from 'react-router-dom';
import { 
  FaCar, 
  FaDollarSign, 
  FaMoneyBillWave, 
  FaShieldAlt, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPaperPlane,
} from 'react-icons/fa';
import logo from '../../assets/logos/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    { label: 'Buy Cars', to: '/buy-cars', icon: FaCar },
    { label: 'Sell Car', to: '/sell-car', icon: FaDollarSign },
    { label: 'Finance', to: '/finance', icon: FaMoneyBillWave },
    { label: 'Insurance', to: '/insurance', icon: FaShieldAlt },
  ];

  const companyLinks = [
    { label: 'About Us', to: '/about' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'Find a Dealer', to: '/dealers/find' },
    { label: 'Careers', to: '/careers' },
  ];

  const socialLinks = [
    { icon: FaFacebookF, to: '#', name: 'Facebook' },
    { icon: FaTwitter, to: '#', name: 'Twitter' },
    { icon: FaInstagram, to: '#', name: 'Instagram' },
    { icon: FaLinkedinIn, to: '#', name: 'LinkedIn' },
  ];

  return (
    <>
      <style>{`
        .footer-container {
          background-color: #0f172a; /* slate-900 */
          color: #94a3b8; /* slate-400 */
          position: relative;
          overflow: hidden;
        }
        
        .footer-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.1;
          pointer-events: none;
        }

        .footer-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #f1f5f9; /* slate-100 */
          margin-bottom: 1.5rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .footer-link {
          display: inline-block;
          color: #94a3b8; /* slate-400 */
          text-decoration: none;
          transition: all 0.25s ease;
          padding: 0.2rem 0;
          position: relative;
        }
        
        .footer-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: 0;
          left: 0;
          background-color: #38bdf8; /* sky-400 */
          transition: width 0.3s ease;
        }

        .footer-link:hover {
          color: #f1f5f9; /* slate-100 */
        }
        
        .footer-link:hover::after {
          width: 100%;
        }

        .social-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          background-color: #1e293b; /* slate-800 */
          color: #94a3b8; /* slate-400 */
          transition: all 0.3s ease;
        }

        .social-icon:hover {
          background-color: #2563eb; /* blue-600 */
          color: white;
          transform: scale(1.1);
          box-shadow: 0 5px 15px rgba(37, 99, 235, 0.3);
        }
        
        .newsletter-form {
          display: flex;
          border-radius: 999px;
          background-color: #1e293b; /* slate-800 */
          border: 1px solid #334155; /* slate-700 */
          padding: 0.25rem;
          transition: border-color 0.3s ease;
        }

        .newsletter-form:focus-within {
          border-color: #2563eb; /* blue-600 */
        }

        .newsletter-input {
          flex-grow: 1;
          background: transparent;
          border: none;
          outline: none;
          color: white;
          padding: 0 1rem;
          font-size: 0.9rem;
        }
        
        .newsletter-input::placeholder {
          color: #64748b; /* slate-500 */
        }

        .newsletter-button {
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: #2563eb; /* blue-600 */
          color: white;
          border-radius: 999px;
          padding: 0.6rem 1rem;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        
        .newsletter-button:hover {
          background: #1d4ed8; /* blue-700 */
        }
        
        .footer-bottom {
          border-top: 1px solid #1e293b; /* slate-800 */
        }

        @media (max-width: 640px) {
          .footer-container {
            padding-bottom: 1rem;
          }
          .footer-glow {
            width: 18rem;
            height: 18rem;
            opacity: 0.08;
          }
          .footer-bottom {
            margin-top: 1rem;
            padding-top: 0.75rem;
          }
        }
      `}</style>

      <footer className="footer-container">
        <div className="footer-glow absolute top-0 left-0 w-96 h-96 bg-blue-700" />
        <div className="footer-glow absolute bottom-0 right-0 w-96 h-96 bg-cyan-700" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            
            {/* Column 1: Brand & Social */}
            <div className="space-y-6">
              <Link to="/" className="inline-block">
                <img src={logo} alt="Logo" className="h-16 w-auto" />
              </Link>
              <p className="text-sm leading-relaxed max-w-xs">
                Your trusted partner for buying, selling, and financing premium pre-owned cars.
              </p>
              <div className="flex items-center gap-4">
                {socialLinks.map((social) => (
                  <a 
                    key={social.name} 
                    href={social.to} 
                    aria-label={social.name}
                    className="social-icon"
                  >
                    <social.icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Services */}
            <div>
              <h4 className="footer-title">Our Services</h4>
              <ul className="space-y-3">
                {serviceLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Company */}
            <div>
              <h4 className="footer-title">Company</h4>
              <ul className="space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="space-y-6">
              <h4 className="footer-title">Stay Updated</h4>
              <p className="text-sm">
                Get the latest deals, new arrivals, and automotive news delivered to your inbox.
              </p>
              <form className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="newsletter-input"
                  aria-label="Email for newsletter"
                />
                <button type="submit" className="newsletter-button" aria-label="Subscribe to newsletter">
                  <FaPaperPlane size={14} />
                </button>
              </form>
            </div>

          </div>

          {/* Bottom Copyright Section */}
          <div className="footer-bottom mt-12 pt-6 text-center text-sm text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>&copy; {currentYear} Shree Mahadev Motors. All Rights Reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;