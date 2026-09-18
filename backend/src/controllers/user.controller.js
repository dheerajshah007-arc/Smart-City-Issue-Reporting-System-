import asyncHandler from '../utils/asyncHandler.js';
import {
  createUserService,
  getAllUsersService,
  getUserByIdService,
  updateUserService,
  deleteUserService
} from '../services/user.service.js';

export const createUser = asyncHandler(async (req, res) => {
  const user = await createUserService(req.body);
  res.status(201).json(user);
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await getAllUsersService();
  res.status(200).json(users);
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await getUserByIdService(Number(req.params.id));
  res.status(200).json(user);
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await updateUserService(
    Number(req.params.id),
    req.body
  );
  res.status(200).json(user);
});

export const deleteUser = asyncHandler(async (req, res) => {
  await deleteUserService(Number(req.params.id));
  res.status(200).json({ message: 'User deleted successfully' });
});
