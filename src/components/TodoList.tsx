import { useState } from 'react';

const TodoList = () => {
  const [todos, setTodos] = useState<string[]>(['React öğren', 'Proje yap']);
  const [inputValue, setInputValue] = useState<string>('');

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      setTodos([...todos, inputValue]);
      setInputValue('');
    }
  };

  const removeTodo = (index: number) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #9c27b0', 
      borderRadius: '10px', 
      margin: '10px' 
    }}>
      <h3>Yapılacaklar Listesi 📝</h3>
      
      <div style={{ marginBottom: '15px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Yeni görev ekle..."
          style={{ 
            padding: '8px', 
            marginRight: '10px', 
            borderRadius: '5px', 
            border: '1px solid #ddd',
            minWidth: '200px'
          }}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button 
          onClick={addTodo}
          style={{ 
            padding: '8px 15px', 
            backgroundColor: '#9c27b0', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Ekle
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo, index) => (
          <li 
            key={index} 
            style={{ 
              padding: '8px', 
              margin: '5px 0', 
              backgroundColor: '#f5f5f5', 
              borderRadius: '5px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span>{todo}</span>
            <button 
              onClick={() => removeTodo(index)}
              style={{ 
                backgroundColor: '#f44336', 
                color: 'white', 
                border: 'none', 
                borderRadius: '3px',
                padding: '5px 10px',
                cursor: 'pointer'
              }}
            >
              Sil
            </button>
          </li>
        ))}
      </ul>
      
      {todos.length === 0 && (
        <p style={{ color: '#666', fontStyle: 'italic' }}>Henüz görev yok!</p>
      )}
    </div>
  );
};

export default TodoList;
