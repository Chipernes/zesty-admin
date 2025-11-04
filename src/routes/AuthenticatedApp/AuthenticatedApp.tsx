import { Route, Routes } from 'react-router-dom';
import Home from './Home/Home';
import NotFound from './NotFound/NotFound';
import OrderService from './Service/OrderService';
import { homeRoute } from 'basics/constants/routes.constants.ts';

const AuthenticatedApp = () => {
  return (
    <>
      <Routes>
        <Route path="*" element={ <NotFound /> } />
        <Route path={ homeRoute } element={ <Home /> } />
        <Route path={ '/service' } element={ <OrderService /> } />
        <Route path={ '/test1' } element={ <Home /> } />
        <Route path={ '/test2' } element={ <Home /> } />
        <Route path={ '/test3' } element={ <Home /> } />
        <Route path={ '/test4' } element={ <Home /> } />
      </Routes>
    </>
  );
};

export default AuthenticatedApp;
