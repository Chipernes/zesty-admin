import { Route, Routes } from 'react-router-dom';
import Login from '../Login/Login.tsx';
import { loginRoute } from 'basics/constants/routes.constants.ts';

const NotAuthenticatedApp = () => {
  return (
    <>
      <Routes>
        <Route path={ loginRoute } element={ <Login /> } />
      </Routes>
    </>
  );
};

export default NotAuthenticatedApp;
