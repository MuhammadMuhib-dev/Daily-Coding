import Counter from './components/Counter.jsx';
import FocusInput from './components/FocusInput.jsx';
import OptimisticMessages from './components/OptimisticMessages.jsx';

export default function App() {
  return (
    <main className="container">
      <h1>Lab 7 - React 19 Hooks</h1>

      <section className="card">
        <h2>Question 1: Counter (useState &amp; useEffect)</h2>
        <Counter />
      </section>

      <section className="card">
        <h2>Question 2: Input Focus (useRef)</h2>
        <FocusInput />
      </section>

      <section className="card">
        <h2>Question 3: Optimistic UI (useOptimistic)</h2>
        <OptimisticMessages />
      </section>
    </main>
  );
}
