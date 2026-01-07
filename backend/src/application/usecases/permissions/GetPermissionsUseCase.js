export class GetPermissionsUseCase {
  constructor(permissionRepository) {
    this.permissionRepository = permissionRepository;
  }

  async execute() {
    return await this.permissionRepository.findAll();
  }
}

