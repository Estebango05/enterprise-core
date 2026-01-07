export class InactivateUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(id) {
    const updated = await this.userRepository.update(id, { estado: false });
    if (!updated) {
      throw new Error('Usuario no encontrado');
    }
    await this.userRepository.setOnlineStatus(id, false);
  }
}

