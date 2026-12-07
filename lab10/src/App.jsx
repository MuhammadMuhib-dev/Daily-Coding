import Counter from './components/Counter.jsx';
import ProductList from './components/ProductList.jsx';

export default function App() {
  return (
    <main className="container">
      <h1>Lab 10 - Redux Toolkit</h1>

      <section className="card">
        <h2>Question 2: Counter (counterSlice)</h2>
        <Counter />
      </section>

      <section className="card">
        <h2>Question 3: Products (createAsyncThunk)</h2>
        <ProductList />
      </section>
    </main>
  );
}
