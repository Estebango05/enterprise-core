# Enterprice Core

Este proyecto es una plataforma ERP modular y escalable, diseñada para centralizar, automatizar y optimizar los procesos clave de una organización en un único sistema integrado. Su objetivo es proporcionar una solución robusta que facilite la gestión operativa, administrativa y estratégica, garantizando control, seguridad y trazabilidad de la información.

La plataforma cuenta con un núcleo de identidad y control de accesos que gestiona usuarios, roles y permisos, asegurando que cada usuario acceda únicamente a la información y funcionalidades correspondientes a su perfil. Su arquitectura modular permite incorporar y evolucionar funcionalidades como gestión de usuarios, reportes, auditoría, finanzas, inventarios, operaciones e integraciones externas, sin comprometer la estabilidad del sistema.

El ERP está orientado a entornos empresariales modernos, con soporte para múltiples módulos, reportes configurables, auditoría de acciones y seguridad basada en estándares, lo que lo hace adecuado tanto para pequeñas organizaciones en crecimiento como para empresas con estructuras complejas. Su diseño facilita la integración con otras plataformas y servicios, funcionando como el centro operativo de la organización.

Características clave:

- Plataforma ERP modular y extensible.

- Gestión centralizada de usuarios, roles y permisos.

- Control de accesos y trazabilidad de operaciones.

- Reportes y métricas para la toma de decisiones.

- Arquitectura escalable, segura y preparada para crecimiento.

- Integración con sistemas y servicios externos.

## Requisitos Previos

- Node.js 18+
- Docker y Docker Compose
- MongoDB (se puede usar con Docker Compose)

## Configuración

### 1. Backend

```bash
cd backend
npm install
```

Crea un archivo `.env` en la carpeta `backend`:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/auth_system
JWT_SECRET=your-secret-key-change-in-production-min-32-chars
JWT_REFRESH_SECRET=your-refresh-secret-key-change-in-production-min-32-chars
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
INACTIVITY_TIMEOUT=1800000
MASTER_USERNAME=admin
MASTER_PASSWORD=Admin123!
MASTER_EMAIL=admin@system.com
```

### 2. Frontend

```bash
cd frontend
npm install
```

### 3. MongoDB con Docker Compose

```bash
docker-compose up -d
```

### 4. Inicializar el Sistema

Ejecuta el seed para crear el grupo MASTER y usuario administrador:

```bash
cd backend
npm run seed
```

Esto creará:
- Grupo `MASTER` con todos los permisos
- Usuario administrador (credenciales en el `.env`)

## Ejecución

### Desarrollo

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

El backend estará en http://localhost:3000
El frontend estará en http://localhost:5173

## API Endpoints

### Autenticación

- `POST /api/auth/login` - Inicio de sesión
- `POST /api/auth/refresh` - Refrescar token
- `POST /api/auth/logout` - Cerrar sesión
- `POST /api/auth/reset-password` - Recuperar contraseña

### Permisos (requiere autenticación y permisos correspondientes)

- `GET /api/permissions` - Obtener todos los permisos
- `POST /api/permissions` - Crear permiso
- `PUT /api/permissions/:id` - Actualizar permiso
- `DELETE /api/permissions/:id` - Eliminar permiso

### Grupos (requiere autenticación y permisos correspondientes)

- `GET /api/groups` - Obtener todos los grupos
- `POST /api/groups` - Crear grupo
- `PUT /api/groups/:id` - Actualizar grupo
- `DELETE /api/groups/:id` - Eliminar grupo

### Usuarios (requiere autenticación y permisos correspondientes)

- `GET /api/users` - Obtener todos los usuarios
- `POST /api/users` - Crear usuario
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario
- `PATCH /api/users/:id/inactivate` - Inactivar usuario


