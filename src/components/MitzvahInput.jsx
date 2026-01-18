import { useState } from 'react';

export default function MitzvahInput({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form className="mitzvah-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="mitzvah-input"
        placeholder="משימה חדשה (לדוגמה: להזמין יין לקידוש)"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="add-btn">
        הוסף
      </button>
    </form>
  );
}