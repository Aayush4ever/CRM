// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        // simple summary endpoints may not exist — we query leads for a summary here
        const res = await api.get('/leads');
        const leads = res.data || [];
        const total = leads.length;
        const byStatus = leads.reduce((acc, l) => { acc[l.status] = (acc[l.status] || 0) + 1; return acc; }, {});
        setSummary({ total, byStatus });
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  return (
    <>
      <Navbar />
      <div style={{ padding: 16 }}>
        <h2>Dashboard</h2>
        {error && <div style={{ color: 'red' }}>{error}</div>}
        {summary ? (
          <div>
            <div>Total leads: {summary.total}</div>
            <div style={{ marginTop: 8 }}>
              {Object.entries(summary.byStatus).map(([k,v]) => <div key={k}>{k}: {v}</div>)}
            </div>
          </div>
        ) : <div>Loading...</div>}
      </div>
    </>
  );
}