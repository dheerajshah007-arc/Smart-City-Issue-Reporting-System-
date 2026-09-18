import prisma from '../prismalib/prisma.js';

/* CREATE Service Request */
export const createServiceRequestService = async (data) => {
  return prisma.service_requests.create({
    data
  });
};

/* READ All Service Requests */
export const getAllServiceRequestsService = async () => {
  return prisma.service_requests.findMany({
    include: {
      user: true,
      department: true
    }
  });
};

/* UPDATE Service Request Status */
export const updateServiceRequestStatusService = async (id, status) => {
  return prisma.service_requests.update({
    where: { id },
    data: { status }
  });
};

/* DELETE Service Request */
export const deleteServiceRequestService = async (id) => {
  return prisma.service_requests.delete({
    where: { id }
  });
};
