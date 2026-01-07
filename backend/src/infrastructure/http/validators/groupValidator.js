import { body } from 'express-validator';

export const createGroupValidator = [
  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre es requerido')
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('descripcion')
    .trim()
    .notEmpty()
    .withMessage('La descripción es requerida')
    .isLength({ min: 5, max: 500 })
    .withMessage('La descripción debe tener entre 5 y 500 caracteres'),
  body('permisos')
    .optional()
    .isArray()
    .withMessage('Los permisos deben ser un array'),
  body('estado')
    .optional()
    .isBoolean()
    .withMessage('El estado debe ser un valor booleano'),
  body('tiempoInactividadPermitido')
    .optional()
    .isInt({ min: 1 })
    .withMessage('El tiempo de inactividad debe ser un número entero positivo (en minutos)'),
];

export const updateGroupValidator = [
  body('nombre')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El nombre no puede estar vacío')
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('descripcion')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('La descripción no puede estar vacía')
    .isLength({ min: 5, max: 500 })
    .withMessage('La descripción debe tener entre 5 y 500 caracteres'),
  body('permisos')
    .optional()
    .isArray()
    .withMessage('Los permisos deben ser un array'),
  body('estado')
    .optional()
    .isBoolean()
    .withMessage('El estado debe ser un valor booleano'),
  body('tiempoInactividadPermitido')
    .optional()
    .isInt({ min: 1 })
    .withMessage('El tiempo de inactividad debe ser un número entero positivo (en minutos)'),
];

