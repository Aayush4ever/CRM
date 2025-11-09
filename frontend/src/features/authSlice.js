// src/features/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';
import { connectSocket, joinUserRoom, disconnectSocket } from '../api/socket';

export const login = createAsyncThunk('auth/login', async (credentials, thunkAPI) => {
  try {
    const res = await api.post('/auth/login', credentials);
    const { token, user } = res.data;
    localStorage.setItem('token', token);
    // connect socket and join user room
    connectSocket();
    setTimeout(() => joinUserRoom(user.id), 300);
    return user;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const register = createAsyncThunk('auth/register', async (payload, thunkAPI) => {
  try {
    const res = await api.post('/auth/register', payload);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const fetchMe = createAsyncThunk('auth/fetchMe', async (_, thunkAPI) => {
  try {
    const res = await api.get('/users/me');
    // ensure socket joins room
    connectSocket();
    setTimeout(() => joinUserRoom(res.data.id), 300);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

const slice = createSlice({
  name: 'auth',
  initialState: { user: null, status: 'idle', error: null },
  reducers: {
    logout(state) {
      state.user = null;
      localStorage.removeItem('token');
      disconnectSocket();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => { state.user = action.payload; state.status = 'succeeded'; state.error = null; })
      .addCase(login.rejected, (state, action) => { state.error = action.payload; state.status = 'failed'; })
      .addCase(register.fulfilled, (state) => { state.status = 'registered'; })
      .addCase(fetchMe.fulfilled, (state, action) => { state.user = action.payload; state.status = 'succeed-fetch'; });
  }
});

export const { logout } = slice.actions;
export default slice.reducer;