import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiArrowRight } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useWishlist } from '../../hooks/useWishlist';
import { useCart } from '../../hooks/useCart';
import { formatPrice, truncateText, getCategoryLabel, getStarsArray } from '../../utils/helpers';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <main className="page-wrapper container">
        <div className="empty-state">
          <div className="empty-state-icon">♡</div>
          <h2>Your wishlist is empty</h2>
          <p>Save products you love by clicking the heart icon.</p>
          <Link to="/products" className="btn btn-primary" id="wishlist-empty-btn">
            Browse Products <FiArrowRight />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="wishlist-page page-wrapper">
      <div className="container">
        <motion.div
          className="wishlist-page__header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="wishlist-page__title">My <span className="text-gradient">Wishlist</span></h1>
            <p className="wishlist-page__subtitle">{wishlistItems.length} saved item{wishlistItems.length !== 1 ? 's' : ''}</p>
          </div>
        </motion.div>

        <div className="wishlist-grid">
          {wishlistItems.map(({ product, productId }, i) => {
            if (!product) return null;
            const inCart = isInCart(productId);
            const stars = getStarsArray(product.rating?.rate ?? 0);

            return (
              <motion.div
                key={productId}
                className="wishlist-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                exit={{ opacity: 0, scale: 0.9 }}
                layout
              >
                {/* Image */}
                <Link to={`/products/${productId}`} className="wishlist-card__img-wrap">
                  <img src={product.image} alt={product.title} className="wishlist-card__img" />
                </Link>

                {/* Body */}
                <div className="wishlist-card__body">
                  <span className="badge badge-primary wishlist-card__cat">{getCategoryLabel(product.category)}</span>
                  <Link to={`/products/${productId}`} className="wishlist-card__title">
                    {truncateText(product.title, 55)}
                  </Link>

                  <div className="wishlist-card__rating">
                    <div className="stars">
                      {stars.map((s, i) => (
                        <span key={i} className={s === 'filled' ? 'star-filled' : 'star-empty'}>★</span>
                      ))}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({product.rating?.count})</span>
                  </div>

                  <div className="wishlist-card__price">{formatPrice(product.price)}</div>
                </div>

                {/* Actions */}
                <div className="wishlist-card__actions">
                  <button
                    id={`wishlist-add-cart-${productId}`}
                    className={`btn btn-sm w-full ${inCart ? 'btn-accent' : 'btn-primary'}`}
                    onClick={() => {
                      if (!inCart) { addToCart(product); toast.success('Added to cart! 🛒'); }
                      else toast.info('Already in cart');
                    }}
                  >
                    <FiShoppingCart size={13} />
                    {inCart ? 'In Cart' : 'Add to Cart'}
                  </button>
                  <button
                    id={`wishlist-remove-${productId}`}
                    className="btn btn-ghost btn-sm btn-icon wishlist-card__remove"
                    onClick={() => { removeFromWishlist(productId); toast.info('Removed from wishlist'); }}
                    aria-label="Remove from wishlist"
                  >
                    <FiHeart size={14} fill="currentColor" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
