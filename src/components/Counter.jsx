import React, { useState } from 'react';
import styles from '../styles/Counter.module.css';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.counterBox}>
      <h2>Counter: {count}</h2>
      <div className={styles.btnGroup}>
        <button onClick={() => setCount(count + 1)}>➕</button>
        <button onClick={() => setCount(count - 1)}>➖</button>
        <button onClick={() => setCount(0)}>🔄</button>
      </div>
    </div>
  );
}

export default Counter;