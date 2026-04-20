import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">◈ <span className="text-gradient">ShopNova</span></span>
          <p className="footer__tagline">Your premium shopping experience</p>
        </div>
        <nav className="footer__nav">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Cart</Link>
        </nav>
        <p className="footer__copy">© {new Date().getFullYear()} ShopNova. Powered by <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">Fake Store API</a>.</p>
      </div>
    </footer>
  );
}
