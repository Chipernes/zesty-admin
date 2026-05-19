import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { Navigate, Outlet } from 'react-router-dom';
import { useCurrentUserState } from '../../../../contexts/user.tsx';
import AdminSidebar from './AdminSidebar.tsx';

const drawerWidth = 260;

const AdminLayout = () => {
  const { user, userLoading } = useCurrentUserState();

  if (userLoading) {
    return (
      <Box sx={ { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' } }>
        <CircularProgress sx={ { color: '#16a34a' } } />
      </Box>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const role = user.role?.toUpperCase();
  if (role !== 'ADMIN' && role !== 'ADMINISTRATION') {
    return <Navigate to="/" replace />;
  }

  return (
    <Box sx={ { display: 'flex', flexGrow: 1, bgcolor: '#f8fafc' } }>
      <AdminSidebar />
      <Box
        component="main"
        sx={
          {
            flexGrow: 1,
            p: 4,
            width: `calc(100% - ${drawerWidth}px)`,
            minHeight: 'calc(100vh - 120px)',
          }
        }
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;
