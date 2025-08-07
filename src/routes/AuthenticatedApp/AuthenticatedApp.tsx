import { Route, Routes } from 'react-router-dom';
import Home from './Home/Home';
import NotFound from './NotFound/NotFound';
import { homeRoute } from 'basics/constants/routes.constants.ts';

const AuthenticatedApp = () => {
  return (
    <>
      <Routes>
        <Route path="*" element={ <NotFound /> } />
        <Route path={ homeRoute } element={ <Home /> } />
      </Routes>
    </>
  );
};

export default AuthenticatedApp;
