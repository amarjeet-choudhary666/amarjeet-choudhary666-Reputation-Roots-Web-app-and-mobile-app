  import { useEffect } from 'react';
  import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
  import { useAuthStore } from './store/authStore';
  import Login from './pages/Login';
  import Register from './pages/Register';
  import Products from './pages/Products';
  import ProductDetail from './pages/ProductDetail';
  import Favorites from './pages/Favorites';
  import AdminProducts from './pages/AdminProducts';
  import ProtectedRoute from './components/ProtectedRoute';
  import ErrorBoundary from './components/ErrorBoundary';
  import './App.css';

  function App() {
    const { initAuth, isAuthenticated } = useAuthStore();

    useEffect(() => {
      initAuth();
    }, [initAuth]);

    return (
      <ErrorBoundary>
        <BrowserRouter>
          <Routes>
            <Route 
              path="/" 
              element={
                isAuthenticated ? (
                  <Navigate to="/products" replace />
                ) : (
                  <Navigate to="/login" replace />
                )
              } 
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/products"
              element={
                <ProtectedRoute>
                  <Products />
                </ProtectedRoute>
              }
            />
            <Route
              path="/products/:id"
              element={
                <ProtectedRoute>
                  <ProductDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/favorites"
              element={
                <ProtectedRoute>
                  <Favorites />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/products"
              element={
                <ProtectedRoute>
                  <AdminProducts />
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </ErrorBoundary>
    );
  }

  export default App;
