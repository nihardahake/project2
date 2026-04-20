import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiArrowLeft, FiCheck, FiCreditCard, FiUser, FiMapPin } from 'react-icons/fi';
import { useCart } from '../../hooks/useCart';
import { formatPrice, getTaxAmount } from '../../utils/helpers';
import './Checkout.css';

// ── Validation schema ──────────────────────────────────
const schema = yup.object({
  firstName: yup.string().required('First name is required').min(2),
  lastName: yup.string().required('Last name is required').min(2),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  address: yup.string().required('Address is required').min(5),
  city: yup.string().required('City is required'),
  zip: yup.string().required('ZIP code is required').matches(/^\d{4,10}$/, 'Enter a valid ZIP'),
  cardNumber: yup.string().required('Card number is required').matches(/^\d{16}$/, 'Must be 16 digits'),
  cardExpiry: yup.string().required('Expiry required').matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Format: MM/YY'),
  cardCvv: yup.string().required('CVV required').matches(/^\d{3,4}$/, '3 or 4 digits'),
});

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const tax = getTaxAmount(cartTotal);
  const total = cartTotal + tax;

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 1200)); // simulate API call
    clearCart();
    setSubmitted(true);
    toast.success('🎉 Order placed successfully!');
  };

  if (cartItems.length === 0 && !submitted) {
    return (
      <main className="page-wrapper container">
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h2>Cart is empty</h2>
          <p>You need items in your cart before checking out.</p>
          <Link to="/products" className="btn btn-primary" id="checkout-empty-btn">Shop Now</Link>
        </div>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="page-wrapper container">
        <motion.div
          className="checkout-success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="checkout-success__icon">✓</div>
          <h1>Order Placed!</h1>
          <p>Thanks for your purchase. Your items will arrive soon.</p>
          <div className="checkout-success__actions">
            <Link to="/products" className="btn btn-primary" id="checkout-success-shop-btn">Continue Shopping</Link>
            <Link to="/" className="btn btn-ghost" id="checkout-success-home-btn">Go Home</Link>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="checkout-page page-wrapper">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="checkout-page__header"
        >
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/cart')} id="checkout-back-btn">
            <FiArrowLeft size={14} /> Back to Cart
          </button>
          <h1 className="checkout-page__title">Checkout</h1>
        </motion.div>

        <div className="checkout-page__layout">
          {/* Form */}
          <motion.form
            className="checkout-form"
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            {/* Shipping */}
            <div className="checkout-section">
              <h2 className="checkout-section__title"><FiUser size={16} /> Shipping Information</h2>
              <div className="checkout-form__row">
                <div className="form-group">
                  <label htmlFor="checkout-firstName">First Name</label>
                  <input id="checkout-firstName" className={`input-field ${errors.firstName ? 'input-error' : ''}`} placeholder="John" {...register('firstName')} />
                  {errors.firstName && <span className="form-error">{errors.firstName.message}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="checkout-lastName">Last Name</label>
                  <input id="checkout-lastName" className={`input-field ${errors.lastName ? 'input-error' : ''}`} placeholder="Doe" {...register('lastName')} />
                  {errors.lastName && <span className="form-error">{errors.lastName.message}</span>}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="checkout-email">Email Address</label>
                <input id="checkout-email" type="email" className={`input-field ${errors.email ? 'input-error' : ''}`} placeholder="john@example.com" {...register('email')} />
                {errors.email && <span className="form-error">{errors.email.message}</span>}
              </div>
            </div>

            {/* Address */}
            <div className="checkout-section">
              <h2 className="checkout-section__title"><FiMapPin size={16} /> Delivery Address</h2>
              <div className="form-group">
                <label htmlFor="checkout-address">Street Address</label>
                <input id="checkout-address" className={`input-field ${errors.address ? 'input-error' : ''}`} placeholder="123 Main Street" {...register('address')} />
                {errors.address && <span className="form-error">{errors.address.message}</span>}
              </div>
              <div className="checkout-form__row">
                <div className="form-group">
                  <label htmlFor="checkout-city">City</label>
                  <input id="checkout-city" className={`input-field ${errors.city ? 'input-error' : ''}`} placeholder="New York" {...register('city')} />
                  {errors.city && <span className="form-error">{errors.city.message}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="checkout-zip">ZIP Code</label>
                  <input id="checkout-zip" className={`input-field ${errors.zip ? 'input-error' : ''}`} placeholder="10001" {...register('zip')} />
                  {errors.zip && <span className="form-error">{errors.zip.message}</span>}
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="checkout-section">
              <h2 className="checkout-section__title"><FiCreditCard size={16} /> Payment Details</h2>
              <div className="form-group">
                <label htmlFor="checkout-cardNumber">Card Number</label>
                <input id="checkout-cardNumber" className={`input-field ${errors.cardNumber ? 'input-error' : ''}`} placeholder="1234567812345678" maxLength={16} {...register('cardNumber')} />
                {errors.cardNumber && <span className="form-error">{errors.cardNumber.message}</span>}
              </div>
              <div className="checkout-form__row">
                <div className="form-group">
                  <label htmlFor="checkout-cardExpiry">Expiry (MM/YY)</label>
                  <input id="checkout-cardExpiry" className={`input-field ${errors.cardExpiry ? 'input-error' : ''}`} placeholder="12/27" {...register('cardExpiry')} />
                  {errors.cardExpiry && <span className="form-error">{errors.cardExpiry.message}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="checkout-cardCvv">CVV</label>
                  <input id="checkout-cardCvv" className={`input-field ${errors.cardCvv ? 'input-error' : ''}`} placeholder="123" maxLength={4} {...register('cardCvv')} />
                  {errors.cardCvv && <span className="form-error">{errors.cardCvv.message}</span>}
                </div>
              </div>
            </div>

            <button
              id="checkout-place-order-btn"
              type="submit"
              className="btn btn-primary checkout-form__submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <><span className="checkout-spinner" /> Processing…</>
              ) : (
                <><FiCheck size={16} /> Place Order — {formatPrice(total)}</>
              )}
            </button>
          </motion.form>

          {/* Order Summary */}
          <motion.div
            className="checkout-summary"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h2 className="checkout-summary__title">Order Summary</h2>
            <div className="checkout-summary__items">
              {cartItems.map(({ product, productId, quantity }) => (
                <div key={productId} className="checkout-summary__item">
                  <div className="checkout-summary__item-img-wrap">
                    <img src={product?.image} alt={product?.title} />
                  </div>
                  <div className="checkout-summary__item-info">
                    <span className="checkout-summary__item-title">{product?.title?.slice(0, 40)}…</span>
                    <span className="checkout-summary__item-qty">× {quantity}</span>
                  </div>
                  <span className="checkout-summary__item-price">{formatPrice((product?.price ?? 0) * quantity)}</span>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div className="checkout-summary__totals">
              <div className="checkout-summary__row"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
              <div className="checkout-summary__row"><span>Shipping</span><span style={{ color: 'var(--success)' }}>FREE</span></div>
              <div className="checkout-summary__row"><span>Tax (8%)</span><span>{formatPrice(tax)}</span></div>
              <div className="checkout-summary__row checkout-summary__row--total"><span>Total</span><span>{formatPrice(total)}</span></div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
