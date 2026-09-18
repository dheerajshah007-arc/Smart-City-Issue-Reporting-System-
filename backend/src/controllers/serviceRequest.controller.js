import asyncHandler from '../utils/asyncHandler.js'
import {
  createServiceRequestService,
  getAllServiceRequestsService,
  updateServiceRequestStatusService,
  deleteServiceRequestService
} from '../services/serviceRequest.service.js';

export const createServiceRequest = asyncHandler(async (req, res) => {

    const request = await createServiceRequestService(req.body);
    res.status(201).json(request);
  
});

export const getAllServiceRequests = asyncHandler(async (req, res) => {
 
    const requests = await getAllServiceRequestsService();
    res.json(requests);
  
});

export const updateServiceRequestStatus = asyncHandler(async (req, res) => {

    const updated = await updateServiceRequestStatusService(
      Number(req.params.id),
      req.body.status
    );
    res.json(updated);
 
});

export const deleteServiceRequest = asyncHandler(async (req, res) => {

    await deleteServiceRequestService(Number(req.params.id));
    res.json({ message: 'Service request deleted' });
  
});
