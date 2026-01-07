export class LogoutUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(userId) {
    await this.userRepository.setOnlineStatus(userId, false);
  }
}

