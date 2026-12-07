import { useState, useEffect } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  // Side effect: runs after every change of `count`
  useEffect(() => {
    document.title = `Count: ${count}`;
    console.log('Counter value changed to:', count);
  }, [count]);

  return (
    <div>
      <p className="big">{count}</p>
      <div className="row">
        <button onClick={() => setCount((c) => c + 1)}>Increment</button>
        <button onClick={() => setCount((c) => c - 1)}>Decrement</button>
        <button className="secondary" onClick={() => setCount(0)}>Reset</button>
      </div>
      <p className="hint">Browser tab title and console update on every change.</p>
    </div>
  );
}
