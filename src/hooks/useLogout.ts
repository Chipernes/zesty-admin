import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

let logoutFn: (() => void) | null = null;

export const LOGOUT_EVENT = 'app:logout';

export const setLogoutHandler = (fn: () => void) => {
  logoutFn = fn;
};

export const logout = () => {
  sessionStorage.removeItem('user');
  localStorage.removeItem('user');
  window.dispatchEvent(new CustomEvent(LOGOUT_EVENT));
  if (logoutFn) logoutFn();
};

export const useLogout = () => {
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    navigate('/login', { replace: true });
  }, [navigate]);

  useEffect(() => {
    setLogoutHandler(handleLogout);
  }, [handleLogout]);

  return handleLogout;
};
