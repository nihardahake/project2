import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import {
  FiArrowLeft, FiHeart, FiShoppingCart, FiCheck, FiMinus, FiPlus, FiStar
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getProduct } from '../../services/api';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice, getStarsArray, getCategoryLabel } from '../../utils/helpers';
import './ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);

  const { addToCart, removeFromCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    setLoading(true);
    setError(null);
    getProduct(id)
      .then(data => { setProduct(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, [id]);

  if (loading) return (
    <div className="page-wrapper container">
      <div className="pd-skeleton">
        <div className="skeleton pd-skeleton__img" />
        <div className="pd-skeleton__body">
          {[80, 60, 40, 100, 50].map((w, i) => (
            <div key={i} className="skeleton" style={{ width: `${w}%`, height: i === 3 ? '80px' : '1rem', borderRadius: 'var(--radius-sm)' }} />
          ))}
        </div>
      </div>
    </div>
  );

  if (error || !product) return (
    <div className="page-wrapper container empty-state">
      <div className="empty-state-icon">⚠️</div>
      <h2>Product not found</h2>
      <p>{error || 'This product may have been removed.'}</p>
      <Link to="/products" className="btn btn-primary">Back to Products</Link>
    </div>
  );

  const inCart = isInCart(product.id);
  const wishlisted = isWishlisted(product.id);
  const stars = getStarsArray(product.rating?.rate ?? 0);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    toast.success(`${qty}× "${product.title.slice(0, 30)}…" added to cart! 🛒`);
  };

  const handleRemoveFromCart = () => {
    removeFromCart(product.id);
    toast.info('Removed from cart');
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    if (!wishlisted) toast.success('Added to wishlist ♥');
    else toast.info('Removed from wishlist');
  };

  // Fake gallery: same image repeated (Fake Store API has only 1 image)
  const gallery = [product.image, product.image, product.image];

  return (
    <motion.main
      className="pd page-wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="container">
        {/* Breadcrumb */}
        <div className="pd__breadcrumb">
          <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} id="pd-back-btn">
            <FiArrowLeft size={14} /> Back
          </button>
          <span className="pd__breadcrumb-sep">/</span>
          <Link to="/products" className="pd__breadcrumb-link">Products</Link>
          <span className="pd__breadcrumb-sep">/</span>
          <span className="pd__breadcrumb-current">{product.title.slice(0, 30)}…</span>
        </div>

        <div className="pd__layout">
          {/* Gallery */}
          <motion.div
            className="pd__gallery"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Swiper modules={[Navigation]} navigation className="pd__swiper">
              {gallery.map((img, i) => (
                <SwiperSlide key={i}>
                  <div className="pd__img-wrap">
                    <img src={img} alt={`${product.title} view ${i + 1}`} className="pd__img" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          {/* Info */}
          <motion.div
            className="pd__info"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            {/* Category badge */}
            <span className="badge badge-primary pd__cat">{getCategoryLabel(product.category)}</span>

            <h1 className="pd__title">{product.title}</h1>

            {/* Rating */}
            <div className="pd__rating">
              <div className="stars">
                {stars.map((s, i) => (
                  <span key={i} className={s === 'filled' ? 'star-filled' : 'star-empty'}>★</span>
                ))}
              </div>
              <span className="pd__rating-val">{product.rating?.rate.toFixed(1)}</span>
              <span className="pd__rating-count">({product.rating?.count} reviews)</span>
            </div>

            {/* Price */}
            <div className="pd__price">{formatPrice(product.price)}</div>

            {/* Description */}
            <p className="pd__desc">{product.description}</p>

            {/* Qty selector */}
            <div className="pd__qty-row">
              <span className="pd__qty-label">Quantity</span>
              <div className="pd__qty">
                <button
                  id="pd-qty-dec"
                  className="pd__qty-btn"
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                >
                  <FiMinus size={14} />
                </button>
                <span className="pd__qty-val">{qty}</span>
                <button
                  id="pd-qty-inc"
                  className="pd__qty-btn"
                  onClick={() => setQty(q => q + 1)}
                >
                  <FiPlus size={14} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="pd__actions">
              {inCart ? (
                <button id="pd-remove-cart-btn" className="btn btn-accent pd__btn-main" onClick={handleRemoveFromCart}>
                  <FiCheck size={16} /> In Cart — Remove
                </button>
              ) : (
                <button id="pd-add-cart-btn" className="btn btn-primary pd__btn-main" onClick={handleAddToCart}>
                  <FiShoppingCart size={16} /> Add to Cart
                </button>
              )}
              <button
                id="pd-wishlist-btn"
                className={`btn pd__btn-wish ${wishlisted ? 'btn-accent' : 'btn-ghost'}`}
                onClick={handleWishlist}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <FiHeart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
                {wishlisted ? 'Wishlisted' : 'Wishlist'}
              </button>
            </div>

            {/* Purchase badges */}
            <div className="pd__badges">
              <span className="pd__trust-badge">🔒 Secure Checkout</span>
              <span className="pd__trust-badge">🚚 Free Shipping</span>
              <span className="pd__trust-badge">↩️ Easy Returns</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.main>
  );
}
