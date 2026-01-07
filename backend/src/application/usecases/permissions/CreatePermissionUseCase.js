export class CreatePermissionUseCase {
  constructor(permissionRepository) {
    this.permissionRepository = permissionRepository;
  }

  async execute(permissionData) {
    const existing = await this.permissionRepository.findByName(permissionData.nombre);
    if (existing) {
      throw new Error('Ya existe un permiso con ese nombre');
    }

    return await this.permissionRepository.create(permissionData);
  }
}

