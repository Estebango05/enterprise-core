export class DeleteUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(id) {
    const deleted = await this.userRepository.delete(id);
    if (!deleted) {
      throw new Error('Usuario no encontrado');
    }
  }
}

