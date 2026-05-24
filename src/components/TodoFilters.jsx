function TodoFilters({ filter, onFilterChange, activeCount }) {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      marginBottom: '20px', 
      padding: '10px', 
      background: '#f9f9f9', 
      borderRadius: '4px' 
    }}>
      <span>Осталось задач: <b>{activeCount}</b></span>
      <div style={{ display: 'flex', gap: '5px' }}>
        {['all', 'active', 'completed'].map(type => (
          <button
            key={type}
            onClick={() => onFilterChange(type)}
            style={{
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
              background: filter === type ? '#007bff' : '#e0e0e0',
              color: filter === type ? 'white' : '#333',
              fontWeight: filter === type ? 'bold' : 'normal'
            }}
          >
            {type === 'all' ? 'Все' : type === 'active' ? 'Активные' : 'Выполненные'}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TodoFilters;