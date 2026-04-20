import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../ProductCard/ProductCard';
import './ProductGrid.css';

// Skeleton card placeholder
function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-card__img" />
      <div className="skeleton-card__body">
        <div className="skeleton skeleton-card__line" style={{ width: '80%' }} />
        <div className="skeleton skeleton-card__line" style={{ width: '60%', height: '0.75rem' }} />
        <div className="skeleton skeleton-card__line" style={{ width: '40%', height: '1.1rem' }} />
      </div>
    </div>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.3 } }),
};

export default function ProductGrid({ products, loading, error, emptyMessage = 'No products found.' }) {
  if (error) {
    return (
      <div className="product-grid__error">
        <p>⚠️ {error}</p>
        <p>Please check your connection and try again.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="product-grid">
        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🔍</div>
        <h2>Nothing here yet</h2>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <motion.div className="product-grid" layout>
      <AnimatePresence mode="popLayout">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.95 }}
            layout
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
