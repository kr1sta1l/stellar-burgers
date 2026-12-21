import { deleteCookie, getCookie, setCookie } from './cookie';

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';
const RESET_PASSWORD_KEY = 'resetPassword';
const RESET_PASSWORD_ALLOWED = 'true';

type TAuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export const saveTokens = ({ accessToken, refreshToken }: TAuthTokens): void => {
  setCookie(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
};

export const clearTokens = (): void => {
  deleteCookie(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

export const hasAccessToken = (): boolean => Boolean(getCookie(ACCESS_TOKEN_KEY));

export const hasRefreshToken = (): boolean =>
  Boolean(localStorage.getItem(REFRESH_TOKEN_KEY));

export const allowPasswordReset = (): void => {
  localStorage.setItem(RESET_PASSWORD_KEY, RESET_PASSWORD_ALLOWED);
};

export const forbidPasswordReset = (): void => {
  localStorage.removeItem(RESET_PASSWORD_KEY);
};

export const isPasswordResetAllowed = (): boolean =>
  Boolean(localStorage.getItem(RESET_PASSWORD_KEY));
