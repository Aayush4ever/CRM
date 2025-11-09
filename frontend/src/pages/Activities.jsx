// src/pages/Activities.jsx
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchActivities, createActivity } from '../features/activitySlice';
import Navbar from '../components/Navbar';
import { useSearchParams } from 'react-router-dom';

export default function Activities() {
  const dispatch = useDispatch();
  const [params] = useSearchParams();
  const leadIdFromUrl = params.get('leadId');
  const [leadId, setLeadId] = useState(leadIdFromUrl || '');
  const activities = useSelector(s => s.activities.byLead[leadId] || []);
  const [form, setForm] = useState({ type: 'NOTE', title: '', notes: '', scheduledAt: '' });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (leadId) dispatch(fetchActivities(leadId));
  }, [leadId, dispatch]);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await dispatch(createActivity({ leadId, ...form })).unwrap();
      setForm({ type: 'NOTE', title: '', notes: '', scheduledAt: '' });
      dispatch(fetchActivities(leadId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: 16 }}>
        <h2>Activities</h2>
        <div style={{ marginBottom: 12 }}>
          <input placeholder="Lead ID" value={leadId} onChange={e => setLeadId(e.target.value)} />
          <button onClick={() => leadId && dispatch(fetchActivities(leadId))}>Load</button>
        </div>

        <form onSubmit={submit} style={{ display: 'flex', gap: 8, flexDirection: 'column', maxWidth: 600 }}>
          <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
            <option value="NOTE">Note</option>
            <option value="CALL">Call</option>
            <option value="MEETING">Meeting</option>
            <option value="STATUS_CHANGE">Status Change</option>
          </select>
          <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
          <textarea placeholder="Notes" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
          <input type="datetime-local" value={form.scheduledAt} onChange={e => setForm({...form, scheduledAt: e.target.value})} />
          <button type="submit">Add Activity</button>
          {error && <div style={{ color: 'red' }}>{error}</div>}
        </form>

        <h3 style={{ marginTop: 20 }}>Activity Log</h3>
        <ul>
          {activities.map(a => (
            <li key={a.id}>
              <strong>{a.type}</strong> — {a.title} — {a.notes} <br/>
              <small>By: {a.performedBy} — {new Date(a.createdAt).toLocaleString()}</small>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}