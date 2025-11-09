// src/features/leadSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const fetchLeads = createAsyncThunk('leads/fetch', async (_, thunkAPI) => {
  try {
    const res = await api.get('/leads');
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const createLead = createAsyncThunk('leads/create', async (payload, thunkAPI) => {
  try {
    const res = await api.post('/leads', payload);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const updateLead = createAsyncThunk('leads/update', async ({ id, data }, thunkAPI) => {
  try {
    const res = await api.put(`/leads/${id}`, data);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const deleteLead = createAsyncThunk('leads/delete', async (id, thunkAPI) => {
  try {
    await api.delete(`/leads/${id}`);
    return id;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

const slice = createSlice({
  name: 'leads',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchLeads.fulfilled, (s, a) => { s.items = a.payload; s.status = 'succeeded'; })
     .addCase(createLead.fulfilled, (s,a) => { s.items.unshift(a.payload); })
     .addCase(updateLead.fulfilled, (s,a) => {
        s.items = s.items.map(l => (l.id === a.payload.id ? a.payload : l));
     })
     .addCase(deleteLead.fulfilled, (s,a) => {
        s.items = s.items.filter(l => l.id !== a.payload);
     });
  }
});

export default slice.reducer;