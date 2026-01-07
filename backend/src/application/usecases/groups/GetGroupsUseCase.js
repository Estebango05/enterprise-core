export class GetGroupsUseCase {
  constructor(groupRepository) {
    this.groupRepository = groupRepository;
  }

  async execute() {
    return await this.groupRepository.findAll();
  }
}

