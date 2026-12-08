import { lazy } from 'react';

const Account = lazy(() => import('@/pages/Subpages/UserAccounts/AccountBasics/Account'));
const ConfirmEmailChange = lazy(
  () => import('@/pages/Subpages/UserAccounts/UpdateInfo/confirmEmailChange')
);
const ForgotPassword = lazy(
  () => import('@/pages/Subpages/UserAccounts/forgotUsernameAndPassword/forgotPassword')
);
const ForgotUsername = lazy(
  () => import('@/pages/Subpages/UserAccounts/forgotUsernameAndPassword/forgotUsername')
);

export const accountRoutes = [
  { path: '/account', element: <Account /> },
  { path: '/confirm-email-change', element: <ConfirmEmailChange /> },
  { path: '/forgot-password', element: <ForgotPassword /> },
  { path: '/forgot-username', element: <ForgotUsername /> },
];