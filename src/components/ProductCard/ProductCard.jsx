import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiCheck } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice, getStarsArray, truncateText, getCategoryLabel } from '../../utils/helpers';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart, removeFromCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  if (!product) return null;

  const inCart = isInCart(product.id);
  const wishlisted = isWishlisted(product.id);
  const stars = getStarsArray(product.rating?.rate ?? 0);

  const handleCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCart) {
      removeFromCart(product.id);
      toast.info(`Removed "${truncateText(product.title, 30)}" from cart`);
    } else {
      addToCart(product);
      toast.success(`Added "${truncateText(product.title, 30)}" to cart! 🛒`);
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (!wishlisted) toast.success(`Added to wishlist ♥`);
    else toast.info(`Removed from wishlist`);
  };

  return (
    <motion.div
      className="product-card"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      layout
    >
      <Link to={`/products/${product.id}`} className="product-card__link">
        {/* Image */}
        <div className="product-card__img-wrap">
          <img
            src={product.image}
            alt={product.title}
            className="product-card__img"
            loading="lazy"
          />
          {/* Wishlist button overlay */}
          <button
            id={`wishlist-btn-${product.id}`}
            className={`product-card__wishlist ${wishlisted ? 'product-card__wishlist--active' : ''}`}
            onClick={handleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <FiHeart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          {/* Category badge */}
          <span className="product-card__cat badge badge-primary">
            {getCategoryLabel(product.category)}
          </span>
        </div>

        {/* Body */}
        <div className="product-card__body">
          <h3 className="product-card__title">{truncateText(product.title, 55)}</h3>

          {/* Stars */}
          <div className="product-card__rating">
            <div className="stars">
              {stars.map((s, i) => (
                <span key={i} className={s === 'filled' ? 'star-filled' : 'star-empty'}>★</span>
              ))}
            </div>
            <span className="product-card__rating-count">({product.rating?.count ?? 0})</span>
          </div>

          {/* Price + Cart */}
          <div className="product-card__footer">
            <span className="product-card__price">{formatPrice(product.price)}</span>
            <button
              id={`cart-btn-${product.id}`}
              className={`product-card__cart-btn btn btn-sm ${inCart ? 'btn-accent' : 'btn-primary'}`}
              onClick={handleCart}
              aria-label={inCart ? 'Remove from cart' : 'Add to cart'}
            >
              {inCart ? <FiCheck size={14} /> : <FiShoppingCart size={14} />}
              {inCart ? 'Added' : 'Add'}
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
