import { useRef } from 'react';

export default function FocusInput() {
  // Stores the DOM node; changing ref.current does NOT cause a re-render
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="row">
        <input ref={inputRef} type="text" placeholder="Type something..." />
        <button type="button" onClick={handleFocus}>Focus Input</button>
      </div>
      <p className="hint">Click the button - the cursor jumps into the input field.</p>
    </form>
  );
}
