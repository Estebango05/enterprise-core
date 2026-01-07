import 'dotenv/config';
import { connectDatabase } from './mongoose/connection.js';
import { MongoUserRepository } from './mongoose/repositories/MongoUserRepository.js';
import { MongoGroupRepository } from './mongoose/repositories/MongoGroupRepository.js';
import { MongoPermissionRepository } from './mongoose/repositories/MongoPermissionRepository.js';
import bcrypt from 'bcryptjs';

const seed = async () => {
  try {
    await connectDatabase();

    const userRepository = new MongoUserRepository();
    const groupRepository = new MongoGroupRepository();
    const permissionRepository = new MongoPermissionRepository();

    console.log('Inicializando sistema...');

    let masterGroup = await groupRepository.findByName('MASTER');
    
    if (!masterGroup) {
      console.log('Creando permisos básicos...');
      
      const permissions = [
        { nombre: 'MASTER', descripcion: 'Permiso maestro que otorga acceso total al sistema', estado: true },
        { nombre: 'users.read', descripcion: 'Ver usuarios', estado: true },
        { nombre: 'users.create', descripcion: 'Crear usuarios', estado: true },
        { nombre: 'users.update', descripcion: 'Actualizar usuarios', estado: true },
        { nombre: 'users.delete', descripcion: 'Eliminar usuarios', estado: true },
        { nombre: 'users.inactivate', descripcion: 'Inactivar usuarios', estado: true },
        { nombre: 'groups.read', descripcion: 'Ver grupos', estado: true },
        { nombre: 'groups.create', descripcion: 'Crear grupos', estado: true },
        { nombre: 'groups.update', descripcion: 'Actualizar grupos', estado: true },
        { nombre: 'groups.delete', descripcion: 'Eliminar grupos', estado: true },
        { nombre: 'permissions.read', descripcion: 'Ver permisos', estado: true },
        { nombre: 'permissions.create', descripcion: 'Crear permisos', estado: true },
        { nombre: 'permissions.update', descripcion: 'Actualizar permisos', estado: true },
        { nombre: 'permissions.delete', descripcion: 'Eliminar permisos', estado: true },
      ];

      const createdPermissions = [];
      for (const permData of permissions) {
        let permission = await permissionRepository.findByName(permData.nombre);
        if (!permission) {
          permission = await permissionRepository.create(permData);
          console.log(`  ✓ Permiso creado: ${permData.nombre}`);
        }
        createdPermissions.push(permission);
      }

      console.log('Creando grupo MASTER...');
      const masterPermissionIds = createdPermissions.map(p => p._id);
      masterGroup = await groupRepository.create({
        nombre: 'MASTER',
        descripcion: 'Grupo maestro con acceso total al sistema',
        permisos: masterPermissionIds,
        estado: true,
        tiempoInactividadPermitido: 60,
      });
      console.log('  ✓ Grupo MASTER creado');
    } else {
      console.log('  ✓ Grupo MASTER ya existe');
    }

    // Obtener todos los permisos para asignarlos al usuario administrador
    const allPermissions = await permissionRepository.findAll();
    const allPermissionIds = allPermissions.map(p => p._id);

    const masterUsername = process.env.MASTER_USERNAME || 'admin';
    let masterUser = await userRepository.findByUsername(masterUsername);

    if (!masterUser) {
      console.log('Creando usuario administrador...');
      const masterPassword = process.env.MASTER_PASSWORD || 'Admin123!';
      const hashedPassword = await bcrypt.hash(masterPassword, 10);

      masterUser = await userRepository.create({
        nombre: 'Administrador',
        apellido: 'Sistema',
        documento: '0000000000',
        correoElectronico: process.env.MASTER_EMAIL || 'admin@system.com',
        nombreUsuario: masterUsername,
        password: hashedPassword,
        grupos: [masterGroup._id],
        permisos: allPermissionIds, // Asignar todos los permisos directamente
        estado: true,
        isOnline: false,
      });
      console.log('  ✓ Usuario administrador creado');
      console.log(`  Usuario: ${masterUsername}`);
      console.log(`  Contraseña: ${masterPassword}`);
      console.log(`  Permisos asignados: ${allPermissionIds.length} (todos los permisos del sistema)`);
    } else {
      console.log('  ✓ Usuario administrador ya existe');
      // Actualizar el usuario existente para asegurar que tenga todos los permisos y el grupo MASTER
      const currentGroups = masterUser.grupos || [];
      const hasMasterGroup = currentGroups.some(g => 
        (typeof g === 'object' ? g._id?.toString() : g) === masterGroup._id.toString()
      );
      
      const updatedGroups = hasMasterGroup ? currentGroups : [...currentGroups, masterGroup._id];
      
      // Combinar permisos existentes con todos los permisos del sistema (sin duplicados)
      const currentPermisos = masterUser.permisos || [];
      const combinedPermisos = [...new Set([...currentPermisos.map(p => p.toString()), ...allPermissionIds.map(p => p.toString())])];
      
      await userRepository.update(masterUser._id, {
        grupos: updatedGroups,
        permisos: combinedPermisos,
        estado: true,
      });
      console.log('  ✓ Usuario administrador actualizado con todos los permisos y acceso MASTER');
    }

    console.log('\n✓ Sistema inicializado correctamente');
    process.exit(0);
  } catch (error) {
    console.error('✗ Error al inicializar sistema:', error);
    process.exit(1);
  }
};

seed();

