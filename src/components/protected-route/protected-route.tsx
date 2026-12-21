import { selectIsAuthChecked, selectUser } from '@selectors';
import { Preloader } from '@ui';
import { Navigate, useLocation } from 'react-router-dom';

import { useSelector } from '@services/store';

import type { ProtectedRouteProps } from './type';
import type { TLocationState } from '@utils-types';

const LOGIN_PATH = '/login';
const DEFAULT_PATH = '/';

export const ProtectedRoute = ({
  onlyUnAuth = false,
  children,
}: ProtectedRouteProps): React.JSX.Element => {
  const isAuthChecked = useSelector(selectIsAuthChecked);
  const user = useSelector(selectUser);
  const location = useLocation();

  if (!isAuthChecked) {
    return <Preloader />;
  }

  if (!onlyUnAuth && !user) {
    return <Navigate replace to={LOGIN_PATH} state={{ from: location }} />;
  }

  if (onlyUnAuth && user) {
    const locationState = location.state as TLocationState | null;

    return <Navigate replace to={locationState?.from ?? DEFAULT_PATH} />;
  }

  return children;
};
