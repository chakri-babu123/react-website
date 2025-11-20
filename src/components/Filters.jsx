import React from 'react';
import { useDispatch } from 'react-redux';
import { setFilters } from '../store/slices/productsSlice';

export default function Filters({ filters, setLocalFilters, products, onClear }) {
  const dispatch = useDispatch();
  const categories = Array.from(new Set(products.map(p => p.category))).filter(Boolean);
  const brands = Array.from(new Set(products.map(p => p.brand))).filter(Boolean);

  const handleChange = (key, value) => {
    setLocalFilters({ ...filters, [key]: value });
    dispatch(setFilters({ [key]: value }));
  };

  return (
    <div style={styles.wrapper}>
      {/* Price Filter */}
      <div style={styles.section}>
        <h4 style={styles.heading}>Widget price filter</h4>

        <label style={styles.label}>Min price</label>
        <input
          type="number"
          placeholder="0"
          value={filters.priceMin}
          onChange={(e) => handleChange('priceMin', e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>Max price</label>
        <input
          type="number"
          placeholder="30"
          value={filters.priceMax}
          onChange={(e) => handleChange('priceMax', e.target.value)}
          style={styles.input}
        />

        <button style={styles.filterBtn}>Filter</button>
      </div>

      <div style={styles.divider}></div>

      {/* Categories */}
      <div style={styles.section}>
        <h4 style={styles.heading}>Product Categories</h4>
        {categories.map((c) => (
          <label key={c} style={styles.checkboxRow}>
            <input
              type="radio"
              checked={filters.category === c}
              onChange={() => handleChange('category', c)}
            />
            <span>{c}</span>
          </label>
        ))}
      </div>

      <div style={styles.divider}></div>

      {/* Brands */}
      <div style={styles.section}>
        <h4 style={styles.heading}>Filter by Brands</h4>
        {brands.map((b) => (
          <label key={b} style={styles.checkboxRow}>
            <input
              type="radio"
              checked={filters.brand === b}
              onChange={() => handleChange('brand', b)}
            />
            <span>{b}</span>
          </label>
        ))}
      </div>

      <div style={styles.divider}></div>

      {/* Status */}
      <div style={styles.section}>
        <h4 style={styles.heading}>Product Status</h4>

        <label style={styles.checkboxRow}>
          <input
            type="radio"
            checked={filters.status === "Available"}
            onChange={() => handleChange('status', 'Available')}
          />
          <span>In Stock</span>
        </label>

        <label style={styles.checkboxRow}>
          <input
            type="radio"
            checked={filters.status === "On Sale"}
            onChange={() => handleChange('status', 'On Sale')}
          />
          <span>On Sale</span>
        </label>
      </div>

      <button style={styles.clearBtn} onClick={onClear}>Clear Filters</button>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "280px",
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    border: "1px solid #eee",
    height: "fit-content",
    position: "sticky",
    top: "20px",
  },

  section: {
    marginBottom: "20px",
  },

  heading: {
    fontSize: "15px",
    fontWeight: "600",
    marginBottom: "10px",
  },

  label: {
    display: "block",
    fontSize: "13px",
    margin: "5px 0 2px",
  },

  input: {
    width: "100%",
    padding: "8px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    marginBottom: "10px",
  },

  checkboxRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "5px 0",
    cursor: "pointer",
    fontSize: "14px",
  },

  divider: {
    height: "1px",
    background: "#eee",
    margin: "15px 0",
  },

  filterBtn: {
    width: "100%",
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    cursor: "pointer",
    background: "#f5f5f5",
    fontSize: "14px",
  },

  clearBtn: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    border: "1px solid #ff3b30",
    background: "#ffecec",
    color: "#ff3b30",
    fontWeight: "600",
    marginTop: "10px",
  }
};
