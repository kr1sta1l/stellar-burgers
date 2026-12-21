import { forgotPassword } from '@slices';
import { ForgotPasswordUI } from '@ui-pages';
import { useState, type SyntheticEvent } from 'react';
import { useNavigate } from 'react-router-dom';

import { useDispatch } from '@services/store';

import type { SerializedError } from '@reduxjs/toolkit';

const RESET_PASSWORD_PATH = '/reset-password';

export const ForgotPassword = (): React.JSX.Element => {
  const [email, setEmail] = useState('');
  const [errorText, setErrorText] = useState<string | undefined>(undefined);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault();

    setErrorText(undefined);
    void dispatch(forgotPassword({ email }))
      .unwrap()
      .then(() => navigate(RESET_PASSWORD_PATH, { replace: true }))
      .catch((error: SerializedError) => setErrorText(error.message));
  };

  return (
    <ForgotPasswordUI
      errorText={errorText}
      email={email}
      setEmail={setEmail}
      handleSubmit={handleSubmit}
    />
  );
};
