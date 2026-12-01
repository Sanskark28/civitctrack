import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PlaceholderPage from './PlaceholderPage';
import './ProtectedRoute.css';

function AdminRoute() {
  const { user, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="route-loading" role="status">
        <span className="route-spinner" />
        Checking your access...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!isAdmin) {
    return (
      <PlaceholderPage
        title="Admins only"
        description="This area is for city authorities. Your account does not have admin access."
        phase="Access denied"
      />
    );
  }

  return <Outlet />;
}

export default AdminRoute;
