import { useState, useEffect } from 'react';
import { getProducts, getProductsByCategory, getCategories } from '../services/api';

export function useProducts(category = null) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const fetch = category
      ? getProductsByCategory(category)
      : getProducts();

    fetch
      .then(data => { if (!cancelled) setProducts(data); })
      .catch(err => { if (!cancelled) setError(err.message || 'Failed to load products'); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [category]);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => {/* non-critical */});
  }, []);

  return { products, categories, loading, error };
}
