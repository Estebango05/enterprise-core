import bcrypt from 'bcryptjs';

export class CreateUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(userData, password) {
    const existingUsername = await this.userRepository.findByUsername(userData.nombreUsuario);
    if (existingUsername) {
      throw new Error('Ya existe un usuario con ese nombre de usuario');
    }

    const existingEmail = await this.userRepository.findByEmail(userData.correoElectronico);
    if (existingEmail) {
      throw new Error('Ya existe un usuario con ese correo electrónico');
    }

    const existingDocument = await this.userRepository.findByDocument(userData.documento);
    if (existingDocument) {
      throw new Error('Ya existe un usuario con ese documento');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
      ...userData,
      password: hashedPassword,
      estado: userData.estado ?? true,
      isOnline: false,
    };

    return await this.userRepository.create(user);
  }
}

