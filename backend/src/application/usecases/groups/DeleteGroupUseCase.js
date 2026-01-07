export class DeleteGroupUseCase {
  constructor(groupRepository) {
    this.groupRepository = groupRepository;
  }

  async execute(id) {
    const deleted = await this.groupRepository.delete(id);
    if (!deleted) {
      throw new Error('Grupo no encontrado');
    }
  }
}

