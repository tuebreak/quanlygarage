import { Router } from 'express';
import UserController from '../controllers/userController';

const router = Router();
const userController = new UserController();

// Route to create a new user
router.post('/users', userController.createUser);

// Route to retrieve user information
router.get('/users/:id', (req, res) => userController.getUser(req, res));

export default router;

// In app.ts
app.use('/products', authMiddleware, productRoutes); // chỉ bảo vệ /products
app.use('/users', userRoutes); // không bảo vệ /users