import { body } from 'express-validator';

export const createUserValidator = [
  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre es requerido')
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('apellido')
    .trim()
    .notEmpty()
    .withMessage('El apellido es requerido')
    .isLength({ min: 2, max: 100 })
    .withMessage('El apellido debe tener entre 2 y 100 caracteres'),
  body('documento')
    .trim()
    .notEmpty()
    .withMessage('El documento es requerido'),
  body('correoElectronico')
    .isEmail()
    .withMessage('Debe ser un email válido')
    .normalizeEmail(),
  body('nombreUsuario')
    .trim()
    .notEmpty()
    .withMessage('El nombre de usuario es requerido')
    .isLength({ min: 3, max: 50 })
    .withMessage('El nombre de usuario debe tener entre 3 y 50 caracteres'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('La contraseña debe tener al menos 8 caracteres'),
  body('grupos')
    .optional()
    .isArray()
    .withMessage('Los grupos deben ser un array'),
  body('permisos')
    .optional()
    .isArray()
    .withMessage('Los permisos deben ser un array'),
  body('estado')
    .optional()
    .isBoolean()
    .withMessage('El estado debe ser un valor booleano'),
];

export const updateUserValidator = [
  body('nombre')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El nombre no puede estar vacío')
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('apellido')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El apellido no puede estar vacío')
    .isLength({ min: 2, max: 100 })
    .withMessage('El apellido debe tener entre 2 y 100 caracteres'),
  body('documento')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El documento no puede estar vacío'),
  body('correoElectronico')
    .optional()
    .isEmail()
    .withMessage('Debe ser un email válido')
    .normalizeEmail(),
  body('nombreUsuario')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El nombre de usuario no puede estar vacío')
    .isLength({ min: 3, max: 50 })
    .withMessage('El nombre de usuario debe tener entre 3 y 50 caracteres'),
  body('password')
    .optional()
    .isLength({ min: 8 })
    .withMessage('La contraseña debe tener al menos 8 caracteres'),
  body('grupos')
    .optional()
    .isArray()
    .withMessage('Los grupos deben ser un array'),
  body('permisos')
    .optional()
    .isArray()
    .withMessage('Los permisos deben ser un array'),
  body('estado')
    .optional()
    .isBoolean()
    .withMessage('El estado debe ser un valor booleano'),
];

