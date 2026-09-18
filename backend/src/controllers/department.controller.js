import asyncHandler from '../utils/asyncHandler.js'
import {
  createDepartmentService,
  getAllDepartmentsService,
  getDepartmentByIdService,
  updateDepartmentService,
  deleteDepartmentService
} from '../services/department.service.js';

export const createDepartment = asyncHandler(async (req, res) => {
 
    const department = await createDepartmentService(req.body);
    res.status(201).json(department);

});

export const getAllDepartments =asyncHandler(async (req, res) => {
  
    const departments = await getAllDepartmentsService();
    res.json(departments);
  
});

export const getDepartmentById =asyncHandler(async (req, res) => {
  
    const department = await getDepartmentByIdService(
      Number(req.params.id)
    );
    res.json(department);
  
});

export const updateDepartment = asyncHandler(async (req, res) => {
 
    const department = await updateDepartmentService(
      Number(req.params.id),
      req.body
    );
    res.json(department);
});

export const deleteDepartment = asyncHandler(async (req, res) => {

    await deleteDepartmentService(Number(req.params.id));
    res.json({ message: 'Department deleted successfully' });
  
});
