import {
  createContext,
  Dispatch,
  FC,
  ReactNode,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useLocation } from 'react-router-dom';
import useLazyGetUserById from '../basics/graphql/queries/getLazyUserById.ts';
import { AuthUserStateType } from '../basics/types/auth.types.ts';
import { logout, LOGOUT_EVENT } from '../hooks/useLogout.ts';

type CurrentUserState = {
  currentUser?: AuthUserStateType | null;
  loading?: boolean;
};

type CurrentUserContext = {
  currentUserData: CurrentUserState;
  setCurrentUserData: Dispatch<SetStateAction<CurrentUserState>>;
  refreshUser: () => Promise<void>;
};

const initialState: CurrentUserContext = {
  currentUserData: {
    currentUser: undefined,
    loading: true,
  },
  setCurrentUserData: () => {},
  refreshUser: async () => {},
};

export const CurrentUserStateContext = createContext<CurrentUserContext>(initialState);

export const CurrentUserProvider: FC<{ children: ReactNode }> = ({ children }) => {
  // const navigate = useNavigate();
  const location = useLocation();
  const { queryGetUserById } = useLazyGetUserById();

  const [currentUserData, setCurrentUserData] = useState<CurrentUserState>({
    currentUser: undefined,
    loading: true,
  });

  const refreshUser = useCallback(async () => {
    const storedUser = sessionStorage.getItem('user');

    if (!storedUser) {
      setCurrentUserData({ currentUser: null, loading: false });
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      const { userId } = parsedUser;
      if (!userId) {
        setCurrentUserData({ currentUser: null, loading: false });
        logout();
        return;
      }

      const { data } = await queryGetUserById({ variables: { id: userId } });
      const user = data?.findOneUser;

      if (user) {
        setCurrentUserData({ currentUser: user, loading: false });
      } else {
        setCurrentUserData({
          currentUser: { ...parsedUser, login: parsedUser.login || 'user' },
          loading: false,
        });
      }
    } catch {
      const storedUserFallback = sessionStorage.getItem('user');
      if (storedUserFallback) {
        const parsedUser = JSON.parse(storedUserFallback);
        setCurrentUserData({
          currentUser: { ...parsedUser, login: parsedUser.login || 'user' },
          loading: false,
        });
      } else {
        setCurrentUserData({ currentUser: null, loading: false });
      }
    }
  }, [queryGetUserById]);

  useEffect(() => {
    refreshUser();
  }, [location.pathname, refreshUser]);

  useEffect(() => {
    const handleStorageChange = () => {
      const user = sessionStorage.getItem('user');
      if (!user) {
        setCurrentUserData({ currentUser: null, loading: false });
      }
    };

    const handleLogoutEvent = () => {
      setCurrentUserData({ currentUser: null, loading: false });
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener(LOGOUT_EVENT, handleLogoutEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener(LOGOUT_EVENT, handleLogoutEvent);
    };
  }, []);

  const contextValue: CurrentUserContext = {
    currentUserData,
    setCurrentUserData,
    refreshUser,
  };

  return (
    <CurrentUserStateContext.Provider value={ contextValue }>
      { children }
    </CurrentUserStateContext.Provider>
  );
};

export const useCurrentUserState = () => {
  const context = useContext(CurrentUserStateContext);
  if (!context) {
    throw new Error('useCurrentUserState must be used within CurrentUserProvider');
  }
  const {
    currentUserData: { currentUser, loading },
    setCurrentUserData,
    refreshUser,
  } = context;

  const clearUser = useCallback(() => {
    setCurrentUserData({ currentUser: null, loading: false });
  }, [setCurrentUserData]);

  return {
    user: currentUser,
    userLoading: !!loading,
    refreshUser,
    clearUser,
  };
};
