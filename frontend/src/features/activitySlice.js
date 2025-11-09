// src/features/activitySlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const fetchActivities = createAsyncThunk('activities/fetch', async (leadId, thunkAPI) => {
  try {
    const res = await api.get(`/activities/lead/${leadId}`);
    return { leadId, items: res.data };
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const createActivity = createAsyncThunk('activities/create', async (payload, thunkAPI) => {
  try {
    const res = await api.post('/activities', payload);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

const slice = createSlice({
  name: 'activities',
  initialState: { byLead: {}, status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchActivities.fulfilled, (s,a) => {
      s.byLead[a.payload.leadId] = a.payload.items;
    })
    .addCase(createActivity.fulfilled, (s,a) => {
      const leadId = a.payload.leadId || a.payload.leadId;
      if (!s.byLead[leadId]) s.byLead[leadId] = [];
      s.byLead[leadId].unshift(a.payload);
    });
  }
});

export default slice.reducer;