import { Route, Routes } from 'react-router-dom';
import Login from '../Login/Login.tsx';
import NotFound from './NotFound/NotFound';
import { loginRoute } from 'basics/constants/routes.constants.ts';

const NotAuthenticatedApp = () => {
  return (
    <>
      <Routes>
        <Route path="*" element={ <NotFound /> } />
        <Route path={ loginRoute } element={ <Login /> } />
      </Routes>
    </>
  );
};

export default NotAuthenticatedApp;
