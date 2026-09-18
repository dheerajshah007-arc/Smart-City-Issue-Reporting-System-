import { loginService, registerService } from '../services/auth.service.js';
import asyncHandler from '../utils/asyncHandler.js'
export const login = asyncHandler(async (req, res) => {
  
    const { email, password } = req.body;

    const result = await loginService(email, password);

    res.status(200).json({
      message: 'Login successful',
      token: result.token,
      user: result.user
    });
});

export const register = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    const result = await registerService(name, email, password);

    res.status(201).json({
      message: 'Registration successful',
      token: result.token,
      user: result.user
    });
});
