import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #4CAF50', 
      borderRadius: '10px', 
      margin: '10px',
      textAlign: 'center'
    }}>
      <h3>Sayaç Component'i</h3>
      <p style={{ fontSize: '2em', color: '#4CAF50' }}>Sayı: {count}</p>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button 
          onClick={decrement}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#f44336', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Azalt (-)
        </button>
        
        <button 
          onClick={reset}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#ff9800', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Sıfırla
        </button>
        
        <button 
          onClick={increment}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#4CAF50', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Artır (+)
        </button>
      </div>
    </div>
  );
};

export default Counter;
