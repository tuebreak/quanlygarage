import { Router } from 'express';
import ProductController from '../controllers/productController';

const router = Router();
const productController = new ProductController();

// Route to add a new product
router.post('/products', productController.addProduct);

// Route to update inventory for a product
router.put('/products/:id/inventory', productController.updateInventory);

export default router;