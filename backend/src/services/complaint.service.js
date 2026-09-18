import prisma from '../prismalib/prisma.js';

/* CREATE Complaint */
export const createComplaintService = async (data) => {
  return prisma.complaints.create({
    data
  });
};

/* READ All Complaints */
export const getAllComplaintsService = async () => {
  return prisma.complaints.findMany({
    include: {
      user: true,
      department: true,
      updates: true
    }
  });
};

/* READ Complaint by ID */
export const getComplaintByIdService = async (id) => {
  return prisma.complaints.findUnique({
    where: { id },
    include: {
      user: true,
      department: true,
      updates: true
    }
  });
};

/* UPDATE Complaint Status + History */
export const updateComplaintStatusService = async (
  complaintId,
  status,
  updatedBy
) => {
  const existing = await prisma.complaints.findUnique({
    where: { id: complaintId }
  });

  if (!existing) {
    throw new Error('COMPLAINT_NOT_FOUND');
  }

  return prisma.$transaction([
    prisma.complaints.update({
      where: { id: complaintId },
      data: { status }
    }),
    prisma.complaint_updates.create({
      data: {
        complaint_id: existing.id,
        updated_by: updatedBy,
        old_status: existing.status,
        new_status: status
      }
    })
  ]);
};

/* DELETE Complaint */
export const deleteComplaintService = async (id) => {
  return prisma.complaints.delete({
    where: { id }
  });
};
