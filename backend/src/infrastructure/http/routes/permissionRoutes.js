import { Router } from 'express';
import { createPermissionValidator, updatePermissionValidator } from '../validators/permissionValidator.js';
import { authMiddleware, requirePermission } from '../middleware/authMiddleware.js';

export const createPermissionRoutes = (permissionController, jwtService) => {
  const router = Router();
  const auth = authMiddleware(jwtService);

  router.get('/', auth, requirePermission('permissions.read'), permissionController.getAll);
  router.post('/', auth, requirePermission('permissions.create'), createPermissionValidator, permissionController.create);
  router.put('/:id', auth, requirePermission('permissions.update'), updatePermissionValidator, permissionController.update);
  router.delete('/:id', auth, requirePermission('permissions.delete'), permissionController.delete);

  return router;
};

