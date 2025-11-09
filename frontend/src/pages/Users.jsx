// src/pages/Users.jsx
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, createUser } from '../features/userSlice';

export default function Users() {
  const dispatch = useDispatch();
  const users = useSelector(s => s.users.items);
  const authUser = useSelector(s => s.auth.user);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'SALES' });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (authUser?.role === 'ADMIN') dispatch(fetchUsers());
  }, [dispatch, authUser]);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await dispatch(createUser(form)).unwrap();
      setForm({ name: '', email: '', password: '', role: 'SALES' });
    } catch (err) {
      setError(err.message);
    }
  };

  if (authUser?.role !== 'ADMIN') return (
    <>
      <Navbar />
      <div style={{ padding: 16 }}>Access denied — admin only</div>
    </>
  );

  return (
    <>
      <Navbar />
      <div style={{ padding: 16 }}>
        <h2>Users</h2>
        <form onSubmit={submit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <input placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
          <select value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
            <option value="ADMIN">ADMIN</option>
            <option value="MANAGER">MANAGER</option>
            <option value="SALES">SALES</option>
          </select>
          <button type="submit">Create</button>
        </form>
        {error && <div style={{ color: 'red' }}>{error}</div>}
        <ul>
          {users.map(u => <li key={u.id}>{u.name || u.email} — {u.role}</li>)}
        </ul>
      </div>
    </>
  );
}