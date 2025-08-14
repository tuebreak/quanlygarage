import { Router } from 'express';
import AuthController from '../controllers/authController';

const router = Router();
const authController = new AuthController();

// Route for user login
router.post('/login', (req, res) => authController.login(req, res));

// Route for user registration
router.post('/register', (req, res) => authController.register(req, res));

export default router;