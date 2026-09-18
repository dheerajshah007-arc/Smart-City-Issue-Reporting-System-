import express from 'express';

import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import departmentRoutes from './routes/department.routes.js';
import complaintRoutes from './routes/complaint.routes.js';
import serviceRequestRoutes from './routes/serviceRequest.routes.js';
import complaintUpdateRoutes from './routes/complaintUpdate.routes.js';

import { errorHandler } from './middleware/error.middleware.js';
import cors from 'cors';

const app = express();

/* ---------- Global Middleware ---------- */
app.use(express.json());


app.use(cors({
  origin: 'http://localhost:5173', // or 3000
  credentials: true
}));


/* ---------- Routes ---------- */
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/service-requests', serviceRequestRoutes);
app.use('/api/complaint-updates', complaintUpdateRoutes);

//Error Handler (MUST be the last middleware)
app.use(errorHandler);

export default app;
