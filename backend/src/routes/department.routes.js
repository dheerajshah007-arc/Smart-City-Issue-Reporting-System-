import express from 'express';
import {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment
} from '../controllers/department.controller.js';

import { authMiddleware } from '../middleware/auth.middleware.js';
import { roleMiddleware } from '../middleware/role.middleware.js';
import { createDepartmentSchema, updateDepartmentSchema } from '../validations/department.schema.js';
import { joiValidate } from '../middleware/joiValidate.middleware.js';
const router = express.Router();

/* Admin only */
router.post(
  '/',
  authMiddleware,
  roleMiddleware(['admin']),
  joiValidate(createDepartmentSchema),
  createDepartment
);

router.get(
  '/',
  authMiddleware,
  getAllDepartments
);

router.get(
  '/:id',
  authMiddleware,
  getDepartmentById
);

router.put(
  '/:id',
  authMiddleware,
  roleMiddleware(['admin']),
  joiValidate(updateDepartmentSchema),
  updateDepartment
);

router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware(['admin']),
  deleteDepartment
);

export default router;
