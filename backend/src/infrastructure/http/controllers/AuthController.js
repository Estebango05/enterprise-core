import { validationResult } from 'express-validator';

export class AuthController {
  constructor(loginUseCase, refreshTokenUseCase, logoutUseCase, resetPasswordUseCase) {
    this.loginUseCase = loginUseCase;
    this.refreshTokenUseCase = refreshTokenUseCase;
    this.logoutUseCase = logoutUseCase;
    this.resetPasswordUseCase = resetPasswordUseCase;
  }

  login = async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { username, password } = req.body;
      const result = await this.loginUseCase.execute(username, password);

      const { password: _, ...userWithoutPassword } = result.user;

      res.json({
        message: 'Inicio de sesión exitoso',
        user: userWithoutPassword,
        tokens: result.tokens,
      });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  };

  refreshToken = async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { refreshToken } = req.body;
      const result = await this.refreshTokenUseCase.execute(refreshToken);

      const { password: _, ...userWithoutPassword } = result.user;

      res.json({
        user: userWithoutPassword,
        tokens: result.tokens,
      });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  };

  logout = async (req, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'No autenticado' });
      }

      await this.logoutUseCase.execute(req.user.userId);
      res.json({ message: 'Sesión cerrada exitosamente' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  resetPassword = async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email } = req.body;
      await this.resetPasswordUseCase.execute(email);

      res.json({ message: 'Se ha enviado un enlace de recuperación a tu email' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
}

