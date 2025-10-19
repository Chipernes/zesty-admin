import {
  createContext,
  Dispatch,
  FC,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from 'react';
import { /* useNavigate, */ useLocation } from 'react-router-dom';
import useLazyGetUserById from '../basics/graphql/queries/getLazyUserById.ts';
import { AuthUserStateType } from '../basics/types/auth.types.ts';
import { logout } from '../hooks/useLogout.ts';

// Тип стану користувача
type CurrentUserState = {
  currentUser?: AuthUserStateType | null;
  loading?: boolean;
};

// Тип контексту
type CurrentUserContext = {
  currentUserData: CurrentUserState;
  setCurrentUserData: Dispatch<SetStateAction<CurrentUserState>>;
  refreshUser: () => Promise<void>;
};

// Початкове значення
const initialState: CurrentUserContext = {
  currentUserData: {
    currentUser: undefined,
    loading: true,
  },
  setCurrentUserData: () => {},
  refreshUser: async () => {},
};

// Створюємо контекст
export const CurrentUserStateContext = createContext<CurrentUserContext>(initialState);

// Провайдер
export const CurrentUserProvider: FC<{ children: ReactNode }> = ({ children }) => {
  // const navigate = useNavigate();
  const location = useLocation();
  const { queryGetUserById } = useLazyGetUserById();

  const [currentUserData, setCurrentUserData] = useState<CurrentUserState>({
    currentUser: undefined,
    loading: true,
  });

  // 🚀 Головна функція: отримати користувача
  const refreshUser = async () => {
    const storedUser = sessionStorage.getItem('user');

    if (!storedUser) {
      setCurrentUserData({ currentUser: null, loading: false });
      return;
    }

    try {
      const { userId } = JSON.parse(storedUser);
      if (!userId) throw new Error('Invalid user data in sessionStorage');

      const { data } = await queryGetUserById({ variables: { id: userId } });
      const user = data?.findOneUser;

      if (user) {
        setCurrentUserData({ currentUser: user, loading: false });
      } else {
        setCurrentUserData({ currentUser: null, loading: false });
      }
    } catch (error) {
      setCurrentUserData({ currentUser: null, loading: false });
      logout();
    }
  };

  // ⚡ Викликаємо refreshUser при старті або зміні location (оновлення сторінки)
  useEffect(() => {
    refreshUser();
  }, [location.pathname]);

  // 🧩 Слухаємо зміни sessionStorage (наприклад, logout у іншій вкладці)
  useEffect(() => {
    const handleStorageChange = () => {
      const user = sessionStorage.getItem('user');
      if (!user) {
        setCurrentUserData({ currentUser: null, loading: false });
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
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

// Хук для використання у компонентах
export const useCurrentUserState = () => {
  const context = useContext(CurrentUserStateContext);
  if (!context) {
    throw new Error('useCurrentUserState must be used within CurrentUserProvider');
  }
  const {
    currentUserData: { currentUser, loading },
  } = context;

  return {
    user: currentUser,
    userLoading: !!loading,
  };
};
