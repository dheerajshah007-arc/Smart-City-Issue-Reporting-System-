import prisma from '../prismalib/prisma.js';

/* CREATE Complaint Update */
export const createComplaintUpdateService = async (data) => {
  return prisma.complaint_updates.create({
    data
  });
};

/* READ All Complaint Updates */
export const getAllComplaintUpdatesService = async () => {
  return prisma.complaint_updates.findMany({
    include: {
      complaint: true,
      user: true
    }
  });
};

/* READ Updates by Complaint ID */
export const getUpdatesByComplaintIdService = async (complaintId) => {
  return prisma.complaint_updates.findMany({
    where: { complaint_id: complaintId },
    orderBy: { updated_at: 'desc' }
  });
};

/* DELETE Complaint Update */
export const deleteComplaintUpdateService = async (id) => {
  return prisma.complaint_updates.delete({
    where: { id }
  });
};
