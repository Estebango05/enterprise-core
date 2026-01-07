import { Router } from 'express';
import { createUserValidator, updateUserValidator } from '../validators/userValidator.js';
import { authMiddleware, requirePermission } from '../middleware/authMiddleware.js';
import { inactivityMiddleware } from '../middleware/inactivityMiddleware.js';

export const createUserRoutes = (userController, jwtService, userRepository, groupRepository) => {
  const router = Router();
  const auth = authMiddleware(jwtService);
  const inactivity = inactivityMiddleware(userRepository, groupRepository);

  router.get('/', auth, inactivity, requirePermission('users.read'), userController.getAll);
  router.post('/', auth, inactivity, requirePermission('users.create'), createUserValidator, userController.create);
  router.put('/:id', auth, inactivity, requirePermission('users.update'), updateUserValidator, userController.update);
  router.delete('/:id', auth, inactivity, requirePermission('users.delete'), userController.delete);
  router.patch('/:id/inactivate', auth, inactivity, requirePermission('users.inactivate'), userController.inactivate);

  return router;
};

