import asyncHandler from  '../utils/asyncHandler.js'
import {
  createComplaintUpdateService,
  getAllComplaintUpdatesService,
  getUpdatesByComplaintIdService,
  deleteComplaintUpdateService
} from '../services/complaintUpdate.service.js';

export const createComplaintUpdate = asyncHandler(async (req, res) => {
  
    const update = await createComplaintUpdateService(req.body);
    res.status(201).json(update);
  
});

export const getAllComplaintUpdates = asyncHandler(async (req, res) => {
  
    const updates = await getAllComplaintUpdatesService();
    res.json(updates);
 
});

export const getUpdatesByComplaintId = asyncHandler(async (req, res) => {
  
    const updates = await getUpdatesByComplaintIdService(
      Number(req.params.complaintId)
    );
    res.json(updates);
 
});

export const deleteComplaintUpdate =asyncHandler(async (req, res) => {

    await deleteComplaintUpdateService(Number(req.params.id));
    res.json({ message: 'Complaint update deleted' });
  
});
