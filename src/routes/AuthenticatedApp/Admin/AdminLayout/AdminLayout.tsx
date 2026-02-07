import Box from '@mui/material/Box';
import { Navigate, Outlet } from 'react-router-dom';
import { useCurrentUserState } from '../../../../contexts/user.tsx';
import AdminSidebar from './AdminSidebar.tsx';
import AppHeader from '../../../../components/AppHeader/AppHeader.tsx';
import AppFooter from '../../../../components/AppFooter/AppFooter.tsx';

const drawerWidth = 240;

const AdminLayout = () => {
  const { user } = useCurrentUserState();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const role = user.role?.toUpperCase();
  if (role !== 'ADMIN' && role !== 'ADMINISTRATION') {
    return <Navigate to="/" replace />;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppHeader />
      <Box sx={{ display: 'flex', flexGrow: 1 }}>
        <AdminSidebar />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            width: `calc(100% - ${drawerWidth}px)`,
            backgroundColor: '#f3f4f6',
            minHeight: 'calc(100vh - 64px - 48px)',
          }}
        >
          <Outlet />
        </Box>
      </Box>
      <AppFooter />
    </Box>
  );
};

export default AdminLayout;
