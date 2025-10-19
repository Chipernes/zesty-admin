import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

let logoutFn: (() => void) | null = null;

export const setLogoutHandler = (fn: () => void) => {
  logoutFn = fn;
};

export const logout = () => {
  if (logoutFn) logoutFn();
};

export const useLogout = () => {
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem('user');
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
  }, [navigate]);

  useEffect(() => {
    setLogoutHandler(handleLogout);
  }, [handleLogout]);

  return handleLogout;
};
