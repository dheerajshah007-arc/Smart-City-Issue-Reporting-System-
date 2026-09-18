import express from 'express';
import { login, register } from '../controllers/auth.controller.js';
import { joiValidate } from '../middleware/joiValidate.middleware.js';
import { loginSchema, registerSchema } from '../validations/auth.schema.js';

const router = express.Router();

/* LOGIN */
router.post(
  '/login',
  joiValidate(loginSchema),
  login
);

/* REGISTER */
router.post(
  '/register',
  joiValidate(registerSchema),
  register
);

export default router;
