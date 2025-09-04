import { Navigate, useLocation } from 'react-router';
import useAuth from '../hooks/useAuth';
import useRole from '../hooks/useRole';




const AdminRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const [role, roleLoading] = useRole();
    const location = useLocation();

    if (loading || roleLoading) return <Spinner />;
    if (!user || role !== 'admin') return <Navigate to="/" state={{ from: location }} replace />;

    return children;
};

export default AdminRoute;