import express from 'express';
import {
  createComplaintUpdate,
  getAllComplaintUpdates,
  getUpdatesByComplaintId,
  deleteComplaintUpdate
} from '../controllers/complaintUpdate.controller.js';

import { authMiddleware } from '../middleware/auth.middleware.js';
import { roleMiddleware } from '../middleware/role.middleware.js';
import { createComplaintUpdateSchema } from '../validations/complaintUpdate.schema.js';
import { joiValidate } from '../middleware/joiValidate.middleware.js';

const router = express.Router();


router.post(
  '/',
  authMiddleware,
  roleMiddleware(['department', 'admin']),
  joiValidate(createComplaintUpdateSchema),
  createComplaintUpdate
);



router.get(
  '/',
  authMiddleware,
  roleMiddleware(['admin']),
  getAllComplaintUpdates
);

router.get(
  '/complaint/:complaintId',
  authMiddleware,
  getUpdatesByComplaintId
);

router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware(['admin']),
  deleteComplaintUpdate
);

export default router;
