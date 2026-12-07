import { useOptimistic, useState } from 'react';

// Simulated server request (1.5 second delay)
function sendMessageToServer(text, shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error('Server error: message could not be sent.'));
      else resolve({ id: crypto.randomUUID(), text });
    }, 1500);
  });
}

export default function OptimisticMessages() {
  const [messages, setMessages] = useState([{ id: 'm1', text: 'Hello from the server!' }]);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [error, setError] = useState('');

  // optimisticMessages = real messages + any pending (not yet confirmed) message
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (currentMessages, newMessage) => [...currentMessages, newMessage]
  );

  // React 19 form action: runs inside a transition, so the optimistic state
  // is automatically discarded when the action finishes.
  async function sendAction(formData) {
    const text = formData.get('message')?.toString().trim();
    if (!text) return;

    setError('');
    // 1) Show the message immediately (optimistic)
    addOptimisticMessage({ id: 'temp-' + Date.now(), text, sending: true });

    try {
      // 2) Wait for the simulated request
      const saved = await sendMessageToServer(text, simulateFailure);
      // 3a) Success: real state updated -> reconciliation (pending item replaced by confirmed one)
      setMessages((prev) => [...prev, saved]);
    } catch (err) {
      // 3b) Failure: real state NOT updated -> optimistic message rolls back automatically
      setError(err.message);
    }
  }

  return (
    <div>
      <ul className="messages">
        {optimisticMessages.map((m) => (
          <li key={m.id} className={m.sending ? 'pending' : ''}>
            {m.text} {m.sending && <small>(sending...)</small>}
          </li>
        ))}
      </ul>

      <form action={sendAction}>
        <div className="row">
          <input name="message" type="text" placeholder="Write a message..." />
          <button type="submit">Send</button>
        </div>
      </form>

      <label className="check">
        <input
          type="checkbox"
          checked={simulateFailure}
          onChange={(e) => setSimulateFailure(e.target.checked)}
        />
        Simulate failure (message will roll back)
      </label>

      {error && <p className="error">{error}</p>}
    </div>
  );
}
