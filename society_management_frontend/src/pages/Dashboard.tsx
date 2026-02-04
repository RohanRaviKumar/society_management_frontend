import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import SuperAdminDashboard from './SuperAdminDashboard';
import AdminDashboard from './AdminDashboard';
import HomeOwnerDashboard from './HomeOwnerDashboard';
import VendorDashboard from './VendorDashboard';

const Dashboard = () => {
  const auth = useContext(AuthContext);

  if (!auth || !auth.user) {
    return <div className="container mt-5">Unauthorized</div>;
  }

  const role = auth.user.role;

  if (!role) {
    return <div className="container mt-5">Invalid User</div>;
  }

  switch (role) {
    case 'SUPER_ADMIN':
      return <SuperAdminDashboard />;
    case 'ADMIN':
      return <AdminDashboard />;
    case 'HOME_OWNER':
      return <HomeOwnerDashboard />;
    case 'VENDOR':
      return <VendorDashboard />;
    default:
      return <div className="container mt-5">No Role Assigned</div>;
  }
};

export default Dashboard;
