import prisma from '../prismalib/prisma.js';

/* CREATE Department */
export const createDepartmentService = async (data) => {
  return prisma.departments.create({
    data
  });
};

/* READ All Departments */
export const getAllDepartmentsService = async () => {
  return prisma.departments.findMany({
    include: {
      complaints: true,
      service_requests: true
    }
  });
};

/* READ Department by ID */
export const getDepartmentByIdService = async (id) => {
  return prisma.departments.findUnique({
    where: { id }
  });
};

/* UPDATE Department */
export const updateDepartmentService = async (id, data) => {
  return prisma.departments.update({
    where: { id },
    data
  });
};

/* DELETE Department */
export const deleteDepartmentService = async (id) => {
  return prisma.departments.delete({
    where: { id }
  });
};
