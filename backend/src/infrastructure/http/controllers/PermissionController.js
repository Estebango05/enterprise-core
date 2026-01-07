import { validationResult } from 'express-validator';

export class PermissionController {
  constructor(createPermissionUseCase, getPermissionsUseCase, updatePermissionUseCase, deletePermissionUseCase) {
    this.createPermissionUseCase = createPermissionUseCase;
    this.getPermissionsUseCase = getPermissionsUseCase;
    this.updatePermissionUseCase = updatePermissionUseCase;
    this.deletePermissionUseCase = deletePermissionUseCase;
  }

  create = async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { nombre, descripcion, estado } = req.body;
      const permission = await this.createPermissionUseCase.execute({
        nombre,
        descripcion,
        estado: estado ?? true,
      });

      res.status(201).json(permission);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  getAll = async (req, res) => {
    try {
      const permissions = await this.getPermissionsUseCase.execute();
      res.json(permissions);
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
      const permission = await this.updatePermissionUseCase.execute(id, req.body);

      res.json(permission);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  delete = async (req, res) => {
    try {
      const { id } = req.params;
      await this.deletePermissionUseCase.execute(id);

      res.json({ message: 'Permiso eliminado exitosamente' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
}

