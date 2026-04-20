import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { FiArrowRight, FiShoppingBag, FiStar, FiZap } from 'react-icons/fi';
import ProductCard from '../../components/ProductCard/ProductCard';
import { getProducts } from '../../services/api';
import { getCategoryLabel } from '../../utils/helpers';
import './Home.css';

const CATEGORY_ICONS = {
  "electronics": "💻",
  "jewelery": "💍",
  "men's clothing": "👔",
  "women's clothing": "👗",
};

const HERO_STATS = [
  { icon: <FiShoppingBag />, value: '500+', label: 'Products' },
  { icon: <FiStar />, value: '4.8★', label: 'Avg Rating' },
  { icon: <FiZap />, value: 'Free', label: 'Shipping' },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then(data => {
      setProducts(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const featured = products.slice(0, 8);
  const trending = products.slice(0, 6);
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="home">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="container hero__content">
          <motion.div
            className="hero__text"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="hero__eyebrow badge badge-primary">✦ New Season 2025</span>
            <h1 className="hero__title">
              Discover<br />
              <span className="text-gradient">Premium Products</span><br />
              You'll Love
            </h1>
            <p className="hero__desc">
              Explore thousands of curated products across electronics, fashion, jewelry and more. Quality guaranteed.
            </p>
            <div className="hero__ctas">
              <Link to="/products" className="btn btn-primary btn-lg" id="hero-shop-now-btn">
                Shop Now <FiArrowRight />
              </Link>
              <Link to="/wishlist" className="btn btn-ghost btn-lg" id="hero-wishlist-btn">
                My Wishlist
              </Link>
            </div>
            {/* Stats */}
            <div className="hero__stats">
              {HERO_STATS.map((s, i) => (
                <div key={i} className="hero__stat">
                  <span className="hero__stat-icon">{s.icon}</span>
                  <div>
                    <div className="hero__stat-value">{s.value}</div>
                    <div className="hero__stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero product showcase */}
          <motion.div
            className="hero__showcase"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {!loading && featured.slice(0, 3).map((p, i) => (
              <motion.div
                key={p.id}
                className={`hero__product-preview hero__product-preview--${i}`}
                whileHover={{ scale: 1.05, rotate: 0 }}
                initial={{ rotate: (i - 1) * 6 }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Link to={`/products/${p.id}`}>
                  <img src={p.image} alt={p.title} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Category Tiles ────────────────────────────────── */}
      {categories.length > 0 && (
        <section className="home-section container">
          <div className="section-header">
            <h2 className="section-title">Shop by <span className="text-gradient">Category</span></h2>
            <Link to="/products" className="section-link">View All →</Link>
          </div>
          <div className="category-tiles">
            {categories.map((cat, i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/products?category=${encodeURIComponent(cat)}`}
                  className="category-tile"
                  id={`home-cat-${cat.replace(/\s/g, '-')}`}
                >
                  <span className="category-tile__icon">{CATEGORY_ICONS[cat] || '🛍️'}</span>
                  <span className="category-tile__name">{getCategoryLabel(cat)}</span>
                  <span className="category-tile__arrow">→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ── Featured Carousel ─────────────────────────────── */}
      <section className="home-section container">
        <div className="section-header">
          <h2 className="section-title">Featured <span className="text-gradient">Products</span></h2>
          <Link to="/products" className="section-link">See All →</Link>
        </div>
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          className="home-swiper"
        >
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
              <SwiperSlide key={i}>
                <div className="swiper-skeleton" />
              </SwiperSlide>
            ))
            : featured.map(p => (
              <SwiperSlide key={p.id}>
                <ProductCard product={p} />
              </SwiperSlide>
            ))
          }
        </Swiper>
      </section>

      {/* ── Trending grid ─────────────────────────────────── */}
      <section className="home-section container">
        <div className="section-header">
          <h2 className="section-title">🔥 Trending <span className="text-gradient">Now</span></h2>
          <Link to="/products?sort=rating" className="section-link">View More →</Link>
        </div>
        <div className="trending-grid">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: '400px', borderRadius: 'var(--radius-lg)' }} />
            ))
            : trending.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))
          }
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────── */}
      <section className="home-section container">
        <motion.div
          className="cta-banner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>Ready to start shopping?</h2>
          <p>Browse our full collection of premium products</p>
          <Link to="/products" className="btn btn-primary btn-lg" id="cta-explore-btn">
            Explore All Products <FiArrowRight />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
