export class UpdateGroupUseCase {
  constructor(groupRepository) {
    this.groupRepository = groupRepository;
  }

  async execute(id, groupData) {
    if (groupData.nombre) {
      const existing = await this.groupRepository.findByName(groupData.nombre);
      if (existing && existing._id !== id) {
        throw new Error('Ya existe un grupo con ese nombre');
      }
    }

    const updated = await this.groupRepository.update(id, groupData);
    if (!updated) {
      throw new Error('Grupo no encontrado');
    }

    return updated;
  }
}

