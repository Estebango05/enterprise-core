import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDatabase } from './infrastructure/database/mongoose/connection.js';
import { MongoUserRepository } from './infrastructure/database/mongoose/repositories/MongoUserRepository.js';
import { MongoGroupRepository } from './infrastructure/database/mongoose/repositories/MongoGroupRepository.js';
import { MongoPermissionRepository } from './infrastructure/database/mongoose/repositories/MongoPermissionRepository.js';
import { JwtService } from './infrastructure/services/JwtService.js';
import { LoginUseCase } from './application/usecases/auth/LoginUseCase.js';
import { RefreshTokenUseCase } from './application/usecases/auth/RefreshTokenUseCase.js';
import { LogoutUseCase } from './application/usecases/auth/LogoutUseCase.js';
import { ResetPasswordUseCase } from './application/usecases/auth/ResetPasswordUseCase.js';
import { CreatePermissionUseCase } from './application/usecases/permissions/CreatePermissionUseCase.js';
import { GetPermissionsUseCase } from './application/usecases/permissions/GetPermissionsUseCase.js';
import { UpdatePermissionUseCase } from './application/usecases/permissions/UpdatePermissionUseCase.js';
import { DeletePermissionUseCase } from './application/usecases/permissions/DeletePermissionUseCase.js';
import { CreateGroupUseCase } from './application/usecases/groups/CreateGroupUseCase.js';
import { GetGroupsUseCase } from './application/usecases/groups/GetGroupsUseCase.js';
import { UpdateGroupUseCase } from './application/usecases/groups/UpdateGroupUseCase.js';
import { DeleteGroupUseCase } from './application/usecases/groups/DeleteGroupUseCase.js';
import { CreateUserUseCase } from './application/usecases/users/CreateUserUseCase.js';
import { GetUsersUseCase } from './application/usecases/users/GetUsersUseCase.js';
import { UpdateUserUseCase } from './application/usecases/users/UpdateUserUseCase.js';
import { DeleteUserUseCase } from './application/usecases/users/DeleteUserUseCase.js';
import { InactivateUserUseCase } from './application/usecases/users/InactivateUserUseCase.js';
import { AuthController } from './infrastructure/http/controllers/AuthController.js';
import { PermissionController } from './infrastructure/http/controllers/PermissionController.js';
import { GroupController } from './infrastructure/http/controllers/GroupController.js';
import { UserController } from './infrastructure/http/controllers/UserController.js';
import { createAuthRoutes } from './infrastructure/http/routes/authRoutes.js';
import { createPermissionRoutes } from './infrastructure/http/routes/permissionRoutes.js';
import { createGroupRoutes } from './infrastructure/http/routes/groupRoutes.js';
import { createUserRoutes } from './infrastructure/http/routes/userRoutes.js';
import { authMiddleware } from './infrastructure/http/middleware/authMiddleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const userRepository = new MongoUserRepository();
const groupRepository = new MongoGroupRepository();
const permissionRepository = new MongoPermissionRepository();
const jwtService = new JwtService();

const loginUseCase = new LoginUseCase(userRepository, permissionRepository, groupRepository, jwtService);
const refreshTokenUseCase = new RefreshTokenUseCase(userRepository, permissionRepository, groupRepository, jwtService);
const logoutUseCase = new LogoutUseCase(userRepository);
const resetPasswordUseCase = new ResetPasswordUseCase(userRepository);

const createPermissionUseCase = new CreatePermissionUseCase(permissionRepository);
const getPermissionsUseCase = new GetPermissionsUseCase(permissionRepository);
const updatePermissionUseCase = new UpdatePermissionUseCase(permissionRepository);
const deletePermissionUseCase = new DeletePermissionUseCase(permissionRepository);

const createGroupUseCase = new CreateGroupUseCase(groupRepository);
const getGroupsUseCase = new GetGroupsUseCase(groupRepository);
const updateGroupUseCase = new UpdateGroupUseCase(groupRepository);
const deleteGroupUseCase = new DeleteGroupUseCase(groupRepository);

const createUserUseCase = new CreateUserUseCase(userRepository);
const getUsersUseCase = new GetUsersUseCase(userRepository);
const updateUserUseCase = new UpdateUserUseCase(userRepository);
const deleteUserUseCase = new DeleteUserUseCase(userRepository);
const inactivateUserUseCase = new InactivateUserUseCase(userRepository);

const authController = new AuthController(loginUseCase, refreshTokenUseCase, logoutUseCase, resetPasswordUseCase);
const permissionController = new PermissionController(
  createPermissionUseCase,
  getPermissionsUseCase,
  updatePermissionUseCase,
  deletePermissionUseCase
);
const groupController = new GroupController(createGroupUseCase, getGroupsUseCase, updateGroupUseCase, deleteGroupUseCase);
const userController = new UserController(
  createUserUseCase,
  getUsersUseCase,
  updateUserUseCase,
  deleteUserUseCase,
  inactivateUserUseCase
);

app.use('/api/auth', createAuthRoutes(authController));
app.use('/api/permissions', createPermissionRoutes(permissionController, jwtService));
app.use('/api/groups', createGroupRoutes(groupController, jwtService));
app.use('/api/users', createUserRoutes(userController, jwtService, userRepository, groupRepository));

app.post('/api/auth/logout', authMiddleware(jwtService), authController.logout);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const startServer = async () => {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`✓ Servidor corriendo en puerto ${PORT}`);
    console.log(`✓ Health check: http://localhost:${PORT}/health`);
  });
};

startServer().catch(console.error);
