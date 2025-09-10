import React, { useState } from 'react';
import styles from '../styles/Form.module.css';

function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email.includes('@')) {
      setSubmitted(true);
    }
  };

  return (
    <form className={styles.formBox} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit">Submit</button>
      {submitted && <p className={styles.success}>Form submitted successfully!</p>}
    </form>
  );
}

export default Form;