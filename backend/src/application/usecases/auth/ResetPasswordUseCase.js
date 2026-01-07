export class ResetPasswordUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(email) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      return;
    }

    console.log(`Solicitud de recuperación de contraseña para: ${email}`);
  }
}

