/**
 * Format a number as USD currency
 */
export const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

/**
 * Calculate tax (8%)
 */
export const getTaxAmount = (subtotal) => subtotal * 0.08;

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text, maxLength = 50) =>
  text.length > maxLength ? text.slice(0, maxLength) + '...' : text;

/**
 * Capitalise first letter of each word
 */
export const titleCase = (str) =>
  str.replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * Get star array [filled, filled, empty, ...] from rating
 */
export const getStarsArray = (rating) => {
  const rounded = Math.round(rating);
  return Array.from({ length: 5 }, (_, i) => i < rounded ? 'filled' : 'empty');
};

/**
 * Debounce utility
 */
export const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Category display names
 */
export const CATEGORY_DISPLAY = {
  "electronics": "Electronics",
  "jewelery": "Jewelry",
  "men's clothing": "Men's Clothing",
  "women's clothing": "Women's Clothing",
};

export const getCategoryLabel = (cat) => CATEGORY_DISPLAY[cat] || titleCase(cat);

/**
 * Price range presets
 */
export const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $50', min: 0, max: 50 },
  { label: '$50 – $200', min: 50, max: 200 },
  { label: '$200 – $500', min: 200, max: 500 },
  { label: 'Over $500', min: 500, max: Infinity },
];

/**
 * Sort products array
 */
export const sortProducts = (products, sortKey) => {
  const arr = [...products];
  switch (sortKey) {
    case 'price-asc': return arr.sort((a, b) => a.price - b.price);
    case 'price-desc': return arr.sort((a, b) => b.price - a.price);
    case 'rating': return arr.sort((a, b) => b.rating.rate - a.rating.rate);
    case 'newest': return arr.sort((a, b) => b.id - a.id);
    default: return arr;
  }
};
