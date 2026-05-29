import { FC, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { homeRoute } from '../../basics/constants/routes.constants';
import { useCurrentUserState } from '../../contexts/user';
import { UserRole } from '../../generated/zesty.types';

type ProtectedRouteProps = {
  children: ReactNode;
  allowedRoles: UserRole[];
  redirectTo?: string;
};

const ProtectedRoute: FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
  redirectTo = homeRoute,
}) => {
  const { user, userLoading } = useCurrentUserState();

  if (userLoading) {
    return null;
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to={ redirectTo } replace />;
  }

  return <>{ children }</>;
};

export default ProtectedRoute;
