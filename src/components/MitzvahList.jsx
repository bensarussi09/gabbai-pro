import MitzvahItem from './MitzvahItem';

export default function MitzvahList({ tasks, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', color: '#94a3b8' }}>
        אין משימות כרגע. "יגעת ומצאת תאמין!" ✡️
      </div>
    );
  }

  return (
    <ul className="mitzvah-list">
      {tasks.map((task) => (
        <MitzvahItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}