// src/features/userSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const fetchUsers = createAsyncThunk('users/fetch', async (_, thunkAPI) => {
  try {
    const res = await api.get('/users');
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const createUser = createAsyncThunk('users/create', async (payload, thunkAPI) => {
  try {
    const res = await api.post('/users', payload);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

const slice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchUsers.fulfilled, (s,a) => { s.items = a.payload; });
    b.addCase(createUser.fulfilled, (s,a) => { s.items.unshift(a.payload); });
  }
});

export default slice.reducer;