export class CreateGroupUseCase {
  constructor(groupRepository) {
    this.groupRepository = groupRepository;
  }

  async execute(groupData) {
    const existing = await this.groupRepository.findByName(groupData.nombre);
    if (existing) {
      throw new Error('Ya existe un grupo con ese nombre');
    }

    return await this.groupRepository.create(groupData);
  }
}

