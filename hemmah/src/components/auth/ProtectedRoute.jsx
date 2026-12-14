import { Navigate, useLocation } from 'react-router-dom';
import Loader from '../ui/Loader.jsx';
import useAuth from '../../hooks/useAuth.js';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Loader />;
  return user ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}
