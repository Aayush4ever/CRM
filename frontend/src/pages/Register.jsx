// src/pages/Register.jsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { register } from '../features/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const dispatch = useDispatch();
  const nav = useNavigate();
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await dispatch(register(form)).unwrap();
      nav('/login');
    } catch (err) {
      setError(err.message || 'Register failed');
    }
  };

  return (
    <div style={styles.wrap}>
      <h2>Register</h2>
      <form onSubmit={submit} style={styles.form}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        <button type="submit">Register</button>
        {error && <div style={styles.err}>{error}</div>}
      </form>
    </div>
  );
}

const styles = {
  wrap: { maxWidth: 480, margin: '40px auto', padding: 20, border: '1px solid #eee', borderRadius: 8 },
  form: { display: 'flex', flexDirection: 'column', gap: 8 },
  err: { color: 'red' }
};