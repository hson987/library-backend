import express from 'express';
import userRouter from './userRoutes.js';
import authRouter from './authRoutes.js';
import bookRouter from './bookRouter.js';

const appRouter = express.Router();

appRouter.use('/users', userRouter);
appRouter.use('/', authRouter);
appRouter.use('/books', bookRouter);

export default appRouter;
