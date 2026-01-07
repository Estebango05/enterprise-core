export class UpdatePermissionUseCase {
  constructor(permissionRepository) {
    this.permissionRepository = permissionRepository;
  }

  async execute(id, permissionData) {
    if (permissionData.nombre) {
      const existing = await this.permissionRepository.findByName(permissionData.nombre);
      if (existing && existing._id !== id) {
        throw new Error('Ya existe un permiso con ese nombre');
      }
    }

    const updated = await this.permissionRepository.update(id, permissionData);
    if (!updated) {
      throw new Error('Permiso no encontrado');
    }

    return updated;
  }
}

