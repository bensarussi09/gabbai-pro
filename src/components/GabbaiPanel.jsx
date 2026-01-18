export default function GabbaiPanel({ 
  activeCount, 
  filter, 
  setFilter, 
  onClear 
}) {
  return (
    <div className="gabbai-panel">
      <span>{activeCount} משימות לטיפול</span>

      <div className="filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          הכל
        </button>
        <button 
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          לביצוע
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          בוצע
        </button>
      </div>

      <button className="clear-btn" onClick={onClear}>
        נקה היסטוריה
      </button>
    </div>
  );
}