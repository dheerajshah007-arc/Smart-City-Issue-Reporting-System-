import express from 'express';
import {
  createServiceRequest,
  getAllServiceRequests,
  updateServiceRequestStatus,
  deleteServiceRequest
} from '../controllers/serviceRequest.controller.js';

import { authMiddleware } from '../middleware/auth.middleware.js';
import { roleMiddleware } from '../middleware/role.middleware.js';
import {createServiceRequestSchema,updateServiceRequestStatusSchema} from '../validations/serviceRequest.schema.js'
import { joiValidate } from '../middleware/joiValidate.middleware.js';

const router = express.Router();

/* Citizen */
router.post(
  '/',
  authMiddleware,
  roleMiddleware(['citizen']),
  joiValidate(createServiceRequestSchema),
  createServiceRequest
);

/* Admin */
router.get(
  '/',
  authMiddleware,
  roleMiddleware(['admin']),
  getAllServiceRequests
);

/* Department */
router.put(
  '/:id/status',
  authMiddleware,
  roleMiddleware(['department']),
  joiValidate(updateServiceRequestStatusSchema),
  updateServiceRequestStatus
);

/* Admin */
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware(['admin']),
  deleteServiceRequest
);

export default router;
