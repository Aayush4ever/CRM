// src/pages/Leads.jsx
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLeads, createLead, updateLead, deleteLead } from '../features/leadSlice';
import Navbar from '../components/Navbar';

export default function Leads() {
  const dispatch = useDispatch();
  const leads = useSelector(s => s.leads.items);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '' });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => { dispatch(fetchLeads()); }, [dispatch]);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (editing) {
        await dispatch(updateLead({ id: editing.id, data: form })).unwrap();
        setEditing(null);
      } else {
        await dispatch(createLead(form)).unwrap();
      }
      setForm({ firstName: '', lastName: '', email: '', phone: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (l) => {
    setEditing(l);
    setForm({ firstName: l.firstName || '', lastName: l.lastName || '', email: l.email || '', phone: l.phone || '' });
  };

  const remove = async (id) => {
    try {
      await dispatch(deleteLead(id)).unwrap();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: 16 }}>
        <h2>Leads</h2>
        <form onSubmit={submit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input placeholder="First name" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
          <input placeholder="Last name" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
          <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
          <button type="submit">{editing ? 'Update' : 'Add'}</button>
        </form>
        {error && <div style={{ color:'red' }}>{error}</div>}
        <ul>
          {leads.map(l => (
            <li key={l.id} style={{ marginBottom: 8 }}>
              <strong>{l.firstName} {l.lastName}</strong> — {l.company || '—'} — <em>{l.status}</em>
              <div style={{ marginTop: 4 }}>
                <button onClick={() => startEdit(l)} style={{ marginRight: 8 }}>Edit</button>
                <button onClick={() => remove(l.id)}>Delete</button>
                <a style={{ marginLeft: 12 }} href={`/activities?leadId=${l.id}`}>Activities</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}