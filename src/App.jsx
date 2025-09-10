import React from 'react';
import Counter from './components/counter';
import Form from './components/Form';
import './styles/global.css';

function App() {
  return (
    <div className="appContainer">
      <h1>NeoPulse UI</h1>
      <Counter />
      <Form />
    </div>
  );
}

export default App;
