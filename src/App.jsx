import { useState, useEffect } from 'react';
import MitzvahInput from './components/MitzvahInput';
import MitzvahList from './components/MitzvahList';
import GabbaiPanel from './components/GabbaiPanel';
import './App.css';

function App() {
  // טעינה ראשונית מ-LocalStorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('gabbaiTasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('all');

  // שמירה ל-LocalStorage בכל שינוי
  useEffect(() => {
    localStorage.setItem('gabbaiTasks', JSON.stringify(tasks));
  }, [tasks]);

  // פונקציות ניהול (CRUD)
  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(task => !task.completed));
  };

  // לוגיקת סינון
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="shul-container">
      <header className="header">
        <h1>GabbaiPro</h1>
        <div className="subtitle">ניהול משימות לבית הכנסת</div>
      </header>

      <main>
        <MitzvahInput onAdd={addTask} />
        
        <MitzvahList 
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />

        <GabbaiPanel 
          activeCount={activeCount}
          filter={filter}
          setFilter={setFilter}
          onClear={clearCompleted}
        />
      </main>
    </div>
  );
}

export default App;