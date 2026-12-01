import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    closeMenu();
    await signOut();
    navigate('/');
  };

  const renderActions = (loginClass) =>
    user ? (
      <>
        {isAdmin && (
          <Link to="/admin" className={`btn ${loginClass}`} onClick={closeMenu}>
            Admin
          </Link>
        )}
        <Link to="/dashboard" className={`btn ${loginClass}`} onClick={closeMenu}>
          Dashboard
        </Link>
        <button type="button" className="btn btn-primary" onClick={handleLogout}>
          Log out
        </button>
      </>
    ) : (
      <>
        <Link to="/login" className={`btn ${loginClass}`} onClick={closeMenu}>
          Login
        </Link>
        <Link to="/signup" className="btn btn-primary" onClick={closeMenu}>
          Get Started
        </Link>
      </>
    );

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="navbar-logo-mark">
            <MapPin size={20} strokeWidth={2.5} />
          </span>
          <span className="navbar-logo-text">
            Civic<span>Track</span>
          </span>
        </Link>

        <nav
          className={`navbar-links ${menuOpen ? 'navbar-links-open' : ''}`}
          aria-label="Main navigation"
        >
          <ul>
            <li><Link to="/" onClick={closeMenu}>Home</Link></li>
            <li><Link to="/#how-it-works" onClick={closeMenu}>How It Works</Link></li>
            <li>
              <NavLink
                to="/explore"
                onClick={closeMenu}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                Explore Issues
              </NavLink>
            </li>
            <li><Link to="/#why-civictrack" onClick={closeMenu}>About Us</Link></li>
          </ul>

          <div className="navbar-actions navbar-actions-mobile">
            {renderActions('btn-outline')}
          </div>
        </nav>

        <div className="navbar-actions navbar-actions-desktop">
          {renderActions('btn-ghost')}
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
