import React, { useEffect } from 'react';
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Products from './pages/Products';
import AddProduct from './pages/AddProduct';
import { useSelector, useDispatch } from 'react-redux';
import { listenAuthState, logoutUser } from './store/slices/authSlice';
import Header from './components/Header';
import Footer from './components/Footer';

function ProtectedRoute({ children }) {
  const user = useSelector(s => s.auth.user);
  const loading = useSelector(s => s.auth.loading);
  if (loading) return <div style={{padding:30}}>Checking auth...</div>;
  return user ? children : <Navigate to="/login" replace />;
}

export default function App(){
  const user = useSelector(s => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(()=>{ dispatch(listenAuthState()); },[dispatch]);

  return (
    <div>
     <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
          <Route path="/add-product" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
