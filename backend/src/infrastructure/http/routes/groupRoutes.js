import { Router } from 'express';
import { createGroupValidator, updateGroupValidator } from '../validators/groupValidator.js';
import { authMiddleware, requirePermission } from '../middleware/authMiddleware.js';

export const createGroupRoutes = (groupController, jwtService) => {
  const router = Router();
  const auth = authMiddleware(jwtService);

  router.get('/', auth, requirePermission('groups.read'), groupController.getAll);
  router.post('/', auth, requirePermission('groups.create'), createGroupValidator, groupController.create);
  router.put('/:id', auth, requirePermission('groups.update'), updateGroupValidator, groupController.update);
  router.delete('/:id', auth, requirePermission('groups.delete'), groupController.delete);

  return router;
};

