import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../store/productsSlice.js';

export default function ProductList() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);

  // Dispatch the thunk when the component mounts
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div>
      <div className="row">
        <button onClick={() => dispatch(fetchProducts())}>Reload products</button>
        <button className="danger" onClick={() => dispatch(fetchProducts('/missing.json'))}>
          Simulate error
        </button>
      </div>

      {status === 'loading' && <p className="loading">Loading products...</p>}
      {status === 'failed' && <p className="error">Error: {error}</p>}

      {status === 'succeeded' && (
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th></tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>${p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
