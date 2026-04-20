import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import CartItem from '../../components/CartItem/CartItem';
import { useCart } from '../../hooks/useCart';
import { formatPrice, getTaxAmount } from '../../utils/helpers';
import './Cart.css';

export default function Cart() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const tax = getTaxAmount(cartTotal);
  const total = cartTotal + tax;

  if (cartItems.length === 0) {
    return (
      <main className="page-wrapper container">
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet. Start exploring!</p>
          <Link to="/products" className="btn btn-primary" id="cart-empty-explore-btn">
            Explore Products <FiArrowRight />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page page-wrapper">
      <div className="container">
        {/* Header */}
        <motion.div
          className="cart-page__header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="cart-page__title">Shopping <span className="text-gradient">Cart</span></h1>
            <p className="cart-page__subtitle">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''}</p>
          </div>
          <button
            id="cart-clear-all-btn"
            className="btn btn-ghost btn-sm"
            onClick={clearCart}
          >
            Clear All
          </button>
        </motion.div>

        <div className="cart-page__layout">
          {/* Items */}
          <div className="cart-page__items">
            {cartItems.map((item, i) => (
              <motion.div
                key={item.productId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <CartItem item={item} />
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <motion.div
            className="cart-page__summary"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="cart-summary__title">Order Summary</h2>

            <div className="cart-summary__rows">
              <div className="cart-summary__row">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Shipping</span>
                <span className="cart-summary__free">FREE</span>
              </div>
              <div className="cart-summary__row">
                <span>Tax (8%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="divider" />
              <div className="cart-summary__row cart-summary__row--total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <Link to="/checkout" className="btn btn-primary w-full cart-summary__checkout-btn" id="cart-checkout-btn">
              Proceed to Checkout <FiArrowRight />
            </Link>
            <Link to="/products" className="btn btn-ghost w-full" id="cart-continue-btn">
              <FiShoppingBag size={15} /> Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
