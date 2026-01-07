export class DeletePermissionUseCase {
  constructor(permissionRepository) {
    this.permissionRepository = permissionRepository;
  }

  async execute(id) {
    const deleted = await this.permissionRepository.delete(id);
    if (!deleted) {
      throw new Error('Permiso no encontrado');
    }
  }
}

