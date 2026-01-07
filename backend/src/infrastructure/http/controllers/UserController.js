import { validationResult } from 'express-validator';

export class UserController {
  constructor(createUserUseCase, getUsersUseCase, updateUserUseCase, deleteUserUseCase, inactivateUserUseCase) {
    this.createUserUseCase = createUserUseCase;
    this.getUsersUseCase = getUsersUseCase;
    this.updateUserUseCase = updateUserUseCase;
    this.deleteUserUseCase = deleteUserUseCase;
    this.inactivateUserUseCase = inactivateUserUseCase;
  }

  create = async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { nombre, apellido, documento, correoElectronico, nombreUsuario, password, grupos, permisos, estado } = req.body;
      const user = await this.createUserUseCase.execute(
        {
          nombre,
          apellido,
          documento,
          correoElectronico,
          nombreUsuario,
          grupos: grupos || [],
          permisos: permisos || [],
          estado: estado ?? true,
        },
        password
      );

      const { password: _, ...userWithoutPassword } = user;
      res.status(201).json(userWithoutPassword);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  getAll = async (req, res) => {
    try {
      const users = await this.getUsersUseCase.execute();
      const usersWithoutPassword = users.map(({ password, ...user }) => user);
      res.json(usersWithoutPassword);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

  update = async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const { password, ...userData } = req.body;
      const user = await this.updateUserUseCase.execute(id, userData, password);

      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  delete = async (req, res) => {
    try {
      const { id } = req.params;
      await this.deleteUserUseCase.execute(id);

      res.json({ message: 'Usuario eliminado exitosamente' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  inactivate = async (req, res) => {
    try {
      const { id } = req.params;
      await this.inactivateUserUseCase.execute(id);

      res.json({ message: 'Usuario inactivado exitosamente' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
}

