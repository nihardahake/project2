import { Link } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { formatPrice, truncateText } from '../../utils/helpers';
import { useCart } from '../../hooks/useCart';
import './CartItem.css';

export default function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();
  const { product, quantity, productId } = item;
  if (!product) return null;

  return (
    <div className="cart-item">
      {/* Image */}
      <Link to={`/products/${productId}`} className="cart-item__img-wrap">
        <img src={product.image} alt={product.title} className="cart-item__img" />
      </Link>

      {/* Info */}
      <div className="cart-item__info">
        <Link to={`/products/${productId}`} className="cart-item__title">
          {truncateText(product.title, 60)}
        </Link>
        <span className="cart-item__price-unit">{formatPrice(product.price)} each</span>

        {/* Quantity stepper */}
        <div className="cart-item__qty">
          <button
            id={`cart-qty-dec-${productId}`}
            className="cart-item__qty-btn"
            onClick={() => updateQuantity(productId, quantity - 1)}
            aria-label="Decrease quantity"
          >
            <FiMinus size={13} />
          </button>
          <span className="cart-item__qty-value">{quantity}</span>
          <button
            id={`cart-qty-inc-${productId}`}
            className="cart-item__qty-btn"
            onClick={() => updateQuantity(productId, quantity + 1)}
            aria-label="Increase quantity"
          >
            <FiPlus size={13} />
          </button>
        </div>
      </div>

      {/* Right: total + remove */}
      <div className="cart-item__right">
        <span className="cart-item__total">{formatPrice(product.price * quantity)}</span>
        <button
          id={`cart-remove-${productId}`}
          className="cart-item__remove"
          onClick={() => removeFromCart(productId)}
          aria-label="Remove item"
        >
          <FiTrash2 size={15} />
        </button>
      </div>
    </div>
  );
}
