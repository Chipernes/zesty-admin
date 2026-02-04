import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { homeRoute } from '../../basics/constants/routes.constants.ts';
import { useSignInMutation } from '../../basics/graphql/mutations/signIn.ts';
import { useCurrentUserState } from '../../contexts/user.tsx';

const useLogin = () => {
  const navigate = useNavigate();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const { refreshUser } = useCurrentUserState();

  const [signInMutation, { loading: signInLoading, error: signInError }] = useSignInMutation();

  const handleSigInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const signedUser = await signInMutation(
      {
        login,
        password,
      },
    );

    if (signedUser) {
      sessionStorage.setItem('user', JSON.stringify(signedUser));
      await refreshUser();
      navigate(homeRoute);
    }
  };

  return {
    setLogin,
    setPassword,
    handleSigInSubmit,
    signInLoading,
    signInError,
  };
};

export default useLogin;
