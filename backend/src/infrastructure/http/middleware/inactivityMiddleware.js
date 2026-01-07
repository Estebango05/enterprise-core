const INACTIVITY_TIMEOUT = parseInt(process.env.INACTIVITY_TIMEOUT || '1800000');

export const inactivityMiddleware = (userRepository, groupRepository) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return next();
      }

      const user = await userRepository.findById(req.user.userId);
      if (!user || !user.estado) {
        return res.status(401).json({ error: 'Usuario inactivo' });
      }

      if (user.lastAccess) {
        const now = new Date();
        const lastAccessTime = new Date(user.lastAccess);
        const inactiveTime = now.getTime() - lastAccessTime.getTime();

        let maxInactiveTime = INACTIVITY_TIMEOUT;
        if (user.grupos && user.grupos.length > 0) {
          for (const groupId of user.grupos) {
            const group = await groupRepository.findById(groupId.toString());
            if (group && group.tiempoInactividadPermitido) {
              const groupTimeout = group.tiempoInactividadPermitido * 60 * 1000;
              maxInactiveTime = Math.max(maxInactiveTime, groupTimeout);
            }
          }
        }

        if (inactiveTime > maxInactiveTime) {
          await userRepository.setOnlineStatus(user._id, false);
          return res.status(401).json({ error: 'Sesión expirada por inactividad' });
        }
      }

      await userRepository.updateLastAccess(req.user.userId);
      await userRepository.setOnlineStatus(req.user.userId, true);

      next();
    } catch (error) {
      console.error('Error en inactivityMiddleware:', error);
      next();
    }
  };
};

