// src/components/ProtectedRoute.jsx
import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchMe } from '../features/authSlice';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const dispatch = useDispatch();

  useEffect(() => {
    if (token) dispatch(fetchMe());
  }, [token, dispatch]);

  if (!token) return <Navigate to="/login" />;
  return children;
};

export default ProtectedRoute;