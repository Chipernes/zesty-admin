import { Navigate, Route, Routes as RouterRoutes } from 'react-router-dom';
import AuthenticatedApp from './AuthenticatedApp/AuthenticatedApp';
import Login from './Login/Login.tsx';

const Routes = () => {
  const user = sessionStorage.getItem('user');

  if (user) {
    return <AuthenticatedApp />;
  }

  return (
    <RouterRoutes>
      <Route path="/login" element={ <Login /> } />
      <Route path="*" element={ <Navigate to="/login" replace /> } />
    </RouterRoutes>
  );
};

export default Routes;
