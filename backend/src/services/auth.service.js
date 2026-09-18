import prisma from '../prismalib/prisma.js';
import bcrypt from 'bcrypt';
import {generateToken} from '../utils/jwtToken.js'
import AppError from '../utils/ApiError.js';

export const loginService = async (email, password) => {
  const user = await prisma.users.findUnique({
    where: { email }
  });

  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = generateToken(
    {
      id: user.id,
      role: user.role,
      email:user.email
    },
  
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
};

export const registerService = async (name, email, password) => {
  /* Check if email already exists */
  const existing = await prisma.users.findUnique({ where: { email } });
  if (existing) {
    throw new AppError('Email already registered', 409);
  }

  /* Hash password */
  const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  /* Create user with citizen role */
  const user = await prisma.users.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: 'citizen'
    }
  });

  /* Generate token for auto-login */
  const token = generateToken({
    id: user.id,
    role: user.role,
    email: user.email
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
};
