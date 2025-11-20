import React, { useMemo, useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';

import { setSearch, setSort, resetFilters } from '../store/slices/productsSlice';

export default function Products() {
  const dispatch = useDispatch();

  const { items, filters, search, sort } = useSelector(s => s.products);

  // ⭐ RESET FILTERS ONCE WHEN PAGE OPENS
  useEffect(() => {
    dispatch(resetFilters());
  }, []);

  // Sync local UI with Redux
  const [localFilters, setLocalFilters] = useState(filters);
  const [q, setQ] = useState(search);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setLocalFilters(filters);
    setQ('');
    setPage(1);
  }, [filters]);

  const perPage = 20;

  // Filtering logic
  const filtered = useMemo(() => {
    let out = [...items];

    if (q.trim()) out = out.filter(p =>
      p.name.toLowerCase().includes(q.toLowerCase())
    );

    if (localFilters.status)
      out = out.filter(p => p.status === localFilters.status);

    if (localFilters.category)
      out = out.filter(p => p.category === localFilters.category);

    if (localFilters.brand)
      out = out.filter(p => p.brand === localFilters.brand);

    const min = Number(localFilters.priceMin) || 0;
    const max = Number(localFilters.priceMax) || Infinity;
    out = out.filter(p => p.price >= min && p.price <= max);

    if (sort === 'rating_desc') out.sort((a, b) => b.rating - a.rating);
    if (sort === 'rating_asc') out.sort((a, b) => a.rating - b.rating);

    return out;
  }, [items, localFilters, q, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  if (!items) return <Spinner />;

  return (
    <div style={styles.page}>
      <h1>Products</h1>

      {/* Search + Sort */}
      <div style={styles.toolbar}>
        <input
          placeholder="Search by name"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            dispatch(setSearch(e.target.value));
            setPage(1);
          }}
          style={styles.search}
        />

        <select
          value={sort}
          onChange={(e) => dispatch(setSort(e.target.value))}
          style={styles.sort}
        >
          <option value="rating_desc">Rating: High → Low</option>
          <option value="rating_asc">Rating: Low → High</option>
        </select>
      </div>

      {/* Layout */}
      <div style={styles.layout}>
        <Filters
          filters={localFilters}
          setLocalFilters={setLocalFilters}
          products={items}
          onClear={() => {
            dispatch(resetFilters());
          }}
        />

        {/* Product Grid */}
        <div style={{ flex: 1 }}>
          <div className="product-grid" style={styles.grid}>
            {pageItems.map((p) => (
              <div
                key={p.sku}
                onClick={() => setSelected(p)}
                style={{ cursor: 'pointer' }}
              >
                <ProductCard product={p} />
              </div>
            ))}
          </div>

          <Pagination current={page} total={totalPages} onChange={setPage} />
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <h3>{selected.name}</h3>
          <img src={selected.image || ''} alt={selected.name} style={{ maxWidth: 200 }} />
          <p>Price: ₹{selected.price}</p>
          <p>Category: {selected.category}</p>
          <p>Brand: {selected.brand}</p>
          <p>Status: {selected.status}</p>
          <p>Quantity: {selected.quantity}</p>
          <p>SKU: {selected.sku}</p>
        </Modal>
      )}
    </div>
  );
}

// Styles
const styles = {
  page: { padding: "20px" },
  toolbar: { display: "flex", gap: "10px", margin: "10px 0 20px" },
  search: { flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid #ddd" },
  sort: { padding: "10px", borderRadius: "6px", border: "1px solid #ddd" },
  layout: { display: "flex", gap: "20px", alignItems: "flex-start" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
  },
};
