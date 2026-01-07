import bcrypt from 'bcryptjs';

export class UpdateUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(id, userData, password) {
    if (userData.nombreUsuario) {
      const existing = await this.userRepository.findByUsername(userData.nombreUsuario);
      if (existing && existing._id !== id) {
        throw new Error('Ya existe un usuario con ese nombre de usuario');
      }
    }

    if (userData.correoElectronico) {
      const existing = await this.userRepository.findByEmail(userData.correoElectronico);
      if (existing && existing._id !== id) {
        throw new Error('Ya existe un usuario con ese correo electrónico');
      }
    }

    if (userData.documento) {
      const existing = await this.userRepository.findByDocument(userData.documento);
      if (existing && existing._id !== id) {
        throw new Error('Ya existe un usuario con ese documento');
      }
    }

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      userData.password = hashedPassword;
    }

    const updated = await this.userRepository.update(id, userData);
    if (!updated) {
      throw new Error('Usuario no encontrado');
    }

    return updated;
  }
}

