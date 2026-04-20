import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiSliders, FiChevronDown } from 'react-icons/fi';
import { getCategoryLabel, PRICE_RANGES } from '../../utils/helpers';
import './Filters.css';

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
];

export default function Filters({
  categories,
  selectedCategories,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  sortKey,
  onSortChange,
  onClearAll,
  hasActiveFilters,
}) {
  const handleCatToggle = (cat) => {
    if (selectedCategories.includes(cat)) {
      onCategoryChange(selectedCategories.filter(c => c !== cat));
    } else {
      onCategoryChange([...selectedCategories, cat]);
    }
  };

  return (
    <aside className="filters">
      {/* Header */}
      <div className="filters__header">
        <span className="filters__title">
          <FiSliders size={16} /> Filters
        </span>
        {hasActiveFilters && (
          <button className="filters__clear btn btn-ghost btn-sm" onClick={onClearAll} id="filters-clear-all">
            <FiX size={13} /> Clear All
          </button>
        )}
      </div>

      {/* Sort */}
      <div className="filters__section">
        <h4 className="filters__section-title">Sort By</h4>
        <div className="filters__sort-wrap">
          <select
            id="filters-sort-select"
            className="filters__sort"
            value={sortKey}
            onChange={e => onSortChange(e.target.value)}
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <FiChevronDown size={14} className="filters__sort-icon" />
        </div>
      </div>

      <div className="filters__divider" />

      {/* Categories */}
      <div className="filters__section">
        <h4 className="filters__section-title">Categories</h4>
        <div className="filters__options">
          {categories.map(cat => {
            const active = selectedCategories.includes(cat);
            return (
              <button
                key={cat}
                id={`filter-cat-${cat.replace(/\s/g, '-')}`}
                className={`filters__option ${active ? 'filters__option--active' : ''}`}
                onClick={() => handleCatToggle(cat)}
              >
                <span className="filters__checkbox">
                  <AnimatePresence>
                    {active && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="filters__checkmark"
                      >✓</motion.span>
                    )}
                  </AnimatePresence>
                </span>
                {getCategoryLabel(cat)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="filters__divider" />

      {/* Price Range */}
      <div className="filters__section">
        <h4 className="filters__section-title">Price Range</h4>
        <div className="filters__options">
          {PRICE_RANGES.map((range, i) => {
            const active = priceRange === i;
            return (
              <button
                key={i}
                id={`filter-price-${i}`}
                className={`filters__option ${active ? 'filters__option--active' : ''}`}
                onClick={() => onPriceRangeChange(i)}
              >
                <span className="filters__radio">
                  {active && <span className="filters__radio-dot" />}
                </span>
                {range.label}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
