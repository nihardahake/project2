import { FiSearch, FiX } from 'react-icons/fi';
import './SearchBar.css';

export default function SearchBar({ value, onChange, placeholder = 'Search products…', id = 'search-bar' }) {
  return (
    <div className="search-bar">
      <FiSearch size={16} className="search-bar__icon" />
      <input
        id={id}
        type="text"
        className="search-bar__input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search products"
      />
      {value && (
        <button
          id={`${id}-clear`}
          className="search-bar__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <FiX size={14} />
        </button>
      )}
    </div>
  );
}
