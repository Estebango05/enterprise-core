import { Router } from 'express';
import { loginValidator, refreshTokenValidator, resetPasswordValidator } from '../validators/authValidator.js';

export const createAuthRoutes = (authController) => {
  const router = Router();

  router.post('/login', loginValidator, authController.login);
  router.post('/refresh', refreshTokenValidator, authController.refreshToken);
  router.post('/reset-password', resetPasswordValidator, authController.resetPassword);

  return router;
};

