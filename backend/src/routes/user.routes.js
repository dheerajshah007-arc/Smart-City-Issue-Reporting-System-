import express from 'express';
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from '../controllers/user.controller.js';
import { joiValidate } from '../middleware/joiValidate.middleware.js';

import { authMiddleware } from '../middleware/auth.middleware.js';
import { roleMiddleware } from '../middleware/role.middleware.js';
import {createUserSchema,updateUserSchema} from '../validations/user.schema.js';

const router = express.Router();

/* Public */
router.post('/',joiValidate(createUserSchema),createUser);

/* Protected */
router.get(
  '/',
  authMiddleware,
  roleMiddleware(['admin']),
  getAllUsers
);

router.get(
  '/:id',
  authMiddleware,
  getUserById
);

router.put(
  '/:id',
  authMiddleware,
  joiValidate(updateUserSchema),
  updateUser
);

router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware(['admin']),
  deleteUser
);

export default router;
