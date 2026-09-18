import {
  createComplaintService,
  getAllComplaintsService,
  getComplaintByIdService,
  updateComplaintStatusService,
  deleteComplaintService
} from '../services/complaint.service.js';
import asyncHandler from '../utils/asyncHandler.js'

export const createComplaint = asyncHandler(async (req, res) => {
    const complaint = await createComplaintService(req.body);
    res.status(201).json(complaint);
 
});

export const getAllComplaints =asyncHandler( async (req, res) => {
 
    const complaints = await getAllComplaintsService();
    res.json(complaints);
 
});

export const getComplaintById = asyncHandler(async (req, res) => {
  
    const complaint = await getComplaintByIdService(
      Number(req.params.id)
    );
    res.json(complaint);
  
});

export const updateComplaintStatus = asyncHandler( async (req, res) => {
  
    const { status, updated_by } = req.body;

    await updateComplaintStatusService(
      Number(req.params.id),
      status,
      updated_by
    );

    res.json({ message: 'Complaint status updated' });
 
});

export const deleteComplaint = asyncHandler(async (req, res) => {
    await deleteComplaintService(Number(req.params.id));
    res.json({ message: 'Complaint deleted' });
 
});
