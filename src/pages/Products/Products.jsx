import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiX, FiFilter } from 'react-icons/fi';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import { useProducts } from '../../hooks/useProducts';
import { useDebounce } from '../../hooks/useDebounce';
import { sortProducts, getCategoryLabel, PRICE_RANGES } from '../../utils/helpers';
import './Products.css';

const ALL_TAB = 'all';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories, loading, error } = useProducts();

  // State
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [selectedCategories, setSelectedCategories] = useState(
    searchParams.get('category') ? [searchParams.get('category')] : []
  );
  const [priceRangeIndex, setPriceRangeIndex] = useState(0);
  const [sortKey, setSortKey] = useState(searchParams.get('sort') || 'default');
  const [activeTab, setActiveTab] = useState(searchParams.get('category') || ALL_TAB);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const debouncedSearch = useDebounce(searchInput, 400);

  // Sync tab → selectedCategories
  useEffect(() => {
    if (activeTab === ALL_TAB) {
      setSelectedCategories([]);
    } else {
      setSelectedCategories([activeTab]);
    }
  }, [activeTab]);

  // Filtered + sorted products
  const filtered = useMemo(() => {
    let list = [...products];

    // Search
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategories.length > 0) {
      list = list.filter(p => selectedCategories.includes(p.category));
    }

    // Price
    const range = PRICE_RANGES[priceRangeIndex];
    if (range && range.max !== Infinity) {
      list = list.filter(p => p.price >= range.min && p.price <= range.max);
    } else if (range && range.min > 0) {
      list = list.filter(p => p.price >= range.min);
    }

    return sortProducts(list, sortKey);
  }, [products, debouncedSearch, selectedCategories, priceRangeIndex, sortKey]);

  const hasActiveFilters = selectedCategories.length > 0 || priceRangeIndex !== 0 || debouncedSearch;

  const clearAll = () => {
    setSearchInput('');
    setSelectedCategories([]);
    setPriceRangeIndex(0);
    setSortKey('default');
    setActiveTab(ALL_TAB);
  };

  const tabs = [ALL_TAB, ...categories];

  return (
    <main className="products-page page-wrapper">
      <div className="container">
        {/* Header */}
        <motion.div
          className="products-page__header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="products-page__title">
              All <span className="text-gradient">Products</span>
            </h1>
            <p className="products-page__subtitle">
              {loading ? 'Loading…' : `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`}
            </p>
          </div>
          <SearchBar
            id="products-search"
            value={searchInput}
            onChange={setSearchInput}
            placeholder="Search by name, category…"
          />
        </motion.div>

        {/* Category Tabs */}
        <div className="products-page__tabs-wrap">
          <div className="products-page__tabs">
            {tabs.map(tab => (
              <button
                key={tab}
                id={`tab-${tab}`}
                className={`products-page__tab ${activeTab === tab ? 'products-page__tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === ALL_TAB ? 'All Products' : getCategoryLabel(tab)}
              </button>
            ))}
          </div>
        </div>

        {/* Active filter chips */}
        {hasActiveFilters && (
          <div className="filter-chips">
            {debouncedSearch && (
              <span className="filter-chip">
                🔍 "{debouncedSearch}"
                <button onClick={() => setSearchInput('')}><FiX size={11} /></button>
              </span>
            )}
            {selectedCategories.map(cat => (
              <span key={cat} className="filter-chip">
                {getCategoryLabel(cat)}
                <button onClick={() => {
                  setSelectedCategories(prev => prev.filter(c => c !== cat));
                  setActiveTab(ALL_TAB);
                }}><FiX size={11} /></button>
              </span>
            ))}
            {priceRangeIndex !== 0 && (
              <span className="filter-chip">
                {PRICE_RANGES[priceRangeIndex].label}
                <button onClick={() => setPriceRangeIndex(0)}><FiX size={11} /></button>
              </span>
            )}
            <button className="filter-chip filter-chip--clear" onClick={clearAll}>
              Clear All
            </button>
          </div>
        )}

        {/* Mobile filter toggle */}
        <button
          id="mobile-filters-toggle"
          className="btn btn-ghost products-page__mobile-filter-btn"
          onClick={() => setShowMobileFilters(v => !v)}
        >
          <FiFilter size={15} /> {showMobileFilters ? 'Hide' : 'Show'} Filters
        </button>

        {/* Main layout */}
        <div className="products-page__layout">
          {/* Sidebar */}
          <div className={`products-page__sidebar ${showMobileFilters ? 'products-page__sidebar--visible' : ''}`}>
            <Filters
              categories={categories}
              selectedCategories={selectedCategories}
              onCategoryChange={cats => { setSelectedCategories(cats); setActiveTab(cats.length === 1 ? cats[0] : ALL_TAB); }}
              priceRange={priceRangeIndex}
              onPriceRangeChange={setPriceRangeIndex}
              sortKey={sortKey}
              onSortChange={setSortKey}
              onClearAll={clearAll}
              hasActiveFilters={hasActiveFilters}
            />
          </div>

          {/* Grid */}
          <div className="products-page__grid">
            <ProductGrid products={filtered} loading={loading} error={error} emptyMessage="Try adjusting your filters or search query." />
          </div>
        </div>
      </div>
    </main>
  );
}
