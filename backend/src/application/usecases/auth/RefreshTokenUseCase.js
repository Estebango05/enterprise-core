export class RefreshTokenUseCase {
  constructor(userRepository, permissionRepository, groupRepository, jwtService) {
    this.userRepository = userRepository;
    this.permissionRepository = permissionRepository;
    this.groupRepository = groupRepository;
    this.jwtService = jwtService;
  }

  async execute(refreshToken) {
    const payload = this.jwtService.verifyRefreshToken(refreshToken);

    const user = await this.userRepository.findById(payload.userId);
    if (!user || !user.estado) {
      throw new Error('Usuario no encontrado o inactivo');
    }

    const permissions = await this.getUserPermissions(user);

    const tokens = this.jwtService.generateTokenPair({
      userId: user._id,
      username: user.nombreUsuario,
      permissions,
    });

    const { password: _, ...userWithoutPassword } = user;
    
    // Agregar los nombres de permisos al objeto user para el frontend
    userWithoutPassword.permisos = permissions;

    return {
      user: userWithoutPassword,
      tokens,
    };
  }

  async getUserPermissions(user) {
    const permissionSet = new Set();

    if (user.grupos && user.grupos.length > 0) {
      for (const groupId of user.grupos) {
        const group = await this.groupRepository.findById(groupId.toString());
        if (group && group.estado && group.permisos) {
          for (const permissionId of group.permisos) {
            const permission = await this.permissionRepository.findById(permissionId.toString());
            if (permission && permission.estado) {
              permissionSet.add(permission.nombre);
            }
          }
        }
      }
    }

    if (user.permisos && user.permisos.length > 0) {
      for (const permissionId of user.permisos) {
        const permission = await this.permissionRepository.findById(permissionId.toString());
        if (permission && permission.estado) {
          permissionSet.add(permission.nombre);
        }
      }
    }

    return Array.from(permissionSet);
  }
}

