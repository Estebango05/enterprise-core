import { validationResult } from 'express-validator';

export class GroupController {
  constructor(createGroupUseCase, getGroupsUseCase, updateGroupUseCase, deleteGroupUseCase) {
    this.createGroupUseCase = createGroupUseCase;
    this.getGroupsUseCase = getGroupsUseCase;
    this.updateGroupUseCase = updateGroupUseCase;
    this.deleteGroupUseCase = deleteGroupUseCase;
  }

  create = async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { nombre, descripcion, permisos, estado, tiempoInactividadPermitido } = req.body;
      const group = await this.createGroupUseCase.execute({
        nombre,
        descripcion,
        permisos: permisos || [],
        estado: estado ?? true,
        tiempoInactividadPermitido,
      });

      res.status(201).json(group);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  getAll = async (req, res) => {
    try {
      const groups = await this.getGroupsUseCase.execute();
      res.json(groups);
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
      const group = await this.updateGroupUseCase.execute(id, req.body);

      res.json(group);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  delete = async (req, res) => {
    try {
      const { id } = req.params;
      await this.deleteGroupUseCase.execute(id);

      res.json({ message: 'Grupo eliminado exitosamente' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
}

