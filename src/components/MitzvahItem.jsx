import { useState } from 'react';

export default function MitzvahItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(task.id, editText);
      setIsEditing(false);
    }
  };

  return (
    <li className={`mitzvah-item ${task.completed ? 'completed' : ''}`}>
      <div className="mitzvah-content">
        <input
          type="checkbox"
          className="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        
        {isEditing ? (
          <input
            type="text"
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
        ) : (
          <span className="text" onDoubleClick={() => setIsEditing(true)}>
            {task.text}
          </span>
        )}
      </div>

      <div className="actions">
        <button className="icon-btn" onClick={() => setIsEditing(true)} title="ערוך">
          ✎
        </button>
        <button className="icon-btn delete-btn" onClick={() => onDelete(task.id)} title="מחק">
          ✕
        </button>
      </div>
    </li>
  );
}