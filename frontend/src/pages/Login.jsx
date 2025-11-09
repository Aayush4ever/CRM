// src/pages/Login.jsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../features/authSlice';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const nav = useNavigate();
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const result = await dispatch(login(form)).unwrap();
      nav('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div style={styles.wrap}>
      <h2>Login</h2>
      <form onSubmit={submit} style={styles.form}>
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        <button type="submit">Login</button>
        {error && <div style={styles.err}>{error}</div>}
      </form>
      <div>Don't have an account? <Link to="/register">Register</Link></div>
    </div>
  );
}

const styles = {
  wrap: { maxWidth: 420, margin: '40px auto', padding: 20, textAlign: 'center', border: '1px solid #eee', borderRadius: 8 },
  form: { display: 'flex', flexDirection: 'column', gap: 8 },
  err: { color: 'red', marginTop: 8 }
};