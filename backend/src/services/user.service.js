import prisma from '../prismalib/prisma.js';

/* CREATE */
export const createUserService = async (data) => {
  return prisma.users.create({
    data
  });
};

/* READ ALL */
export const getAllUsersService = async () => {
  return prisma.users.findMany({
    include: {
      complaints: true,
      service_requests: true
    }
  });
};

/* READ BY ID */
export const getUserByIdService = async (id) => {
  return prisma.users.findUnique({
    where: { id }
  });
};

/* UPDATE */
export const updateUserService = async (id, data) => {
  return prisma.users.update({
    where: { id },
    data
  });
};

/* DELETE */
export const deleteUserService = async (id) => {
  return prisma.users.delete({
    where: { id }
  });
};
