import { Route, Routes } from 'react-router-dom';
import Home from './Home/Home';
import Login from './Login/Login.tsx';
import NotFound from './NotFound/NotFound';
import { homeRoute, loginRoute } from 'basics/constants/routes.constants.ts';

const AuthenticatedApp = () => {
  return (
    <>
      <Routes>
        <Route path="*" element={ <NotFound /> } />
        <Route path={ homeRoute } element={ <Home /> } />
        <Route path={ loginRoute } element={ <Login /> } />
      </Routes>
    </>
  );
};

export default AuthenticatedApp;
