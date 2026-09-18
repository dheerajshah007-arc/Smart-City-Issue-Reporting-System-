import express from 'express';
import {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint
} from '../controllers/complaint.controller.js';

import { authMiddleware } from '../middleware/auth.middleware.js';
import { roleMiddleware } from '../middleware/role.middleware.js';
import {createComplaintSchema,updateComplaintStatusSchema} from '../validations/complaint.schema.js'
import { joiValidate } from '../middleware/joiValidate.middleware.js';

const router = express.Router();

/* Citizen */
router.post(
  '/',
  authMiddleware,
  roleMiddleware('citizen'),
  joiValidate(createComplaintSchema),
  createComplaint
);

/* Admin */
router.get(
  '/',
  authMiddleware,
  roleMiddleware(['admin','department']),
  getAllComplaints
);

/* All authenticated */
router.get(
  '/:id',
  authMiddleware,
  getComplaintById
);

/* Department */
router.put(
  '/:id/status',
  authMiddleware,
  roleMiddleware(['department']),
  joiValidate(updateComplaintStatusSchema),
  updateComplaintStatus
);

/* Admin */
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware(['admin']),
  deleteComplaint
);

export default router;
