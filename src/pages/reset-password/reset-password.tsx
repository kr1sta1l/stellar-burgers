import { resetPassword } from '@slices';
import { ResetPasswordUI } from '@ui-pages';
import { type SyntheticEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useDispatch } from '@services/store';
import { isPasswordResetAllowed } from '@utils/tokens';

import type { SerializedError } from '@reduxjs/toolkit';

const LOGIN_PATH = '/login';
const FORGOT_PASSWORD_PATH = '/forgot-password';

export const ResetPassword = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [errorText, setErrorText] = useState<string | undefined>(undefined);

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault();

    setErrorText(undefined);
    void dispatch(resetPassword({ password, token }))
      .unwrap()
      .then(() => navigate(LOGIN_PATH))
      .catch((error: SerializedError) => setErrorText(error.message));
  };

  useEffect(() => {
    if (!isPasswordResetAllowed()) {
      void navigate(FORGOT_PASSWORD_PATH, { replace: true });
    }
  }, [navigate]);

  return (
    <ResetPasswordUI
      errorText={errorText}
      password={password}
      token={token}
      setPassword={setPassword}
      setToken={setToken}
      handleSubmit={handleSubmit}
    />
  );
};
