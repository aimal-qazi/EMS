import express from 'express';
import { forgotPassword, login, profile, register } from '../controllers/auth.controller';

const authRouter = express.Router();
authRouter.post('/login', login)
authRouter.post('/register', register)
authRouter.post('/forgot-password', forgotPassword)
authRouter.get('/profile', profile)

export default authRouter;