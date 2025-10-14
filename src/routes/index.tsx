import AuthenticatedApp from './AuthenticatedApp/AuthenticatedApp';
import Login from './Login/Login.tsx';

const Routes = () => {
  const user = sessionStorage.getItem('user');

  return user ? <AuthenticatedApp /> : <Login/>;
};

export default Routes;
