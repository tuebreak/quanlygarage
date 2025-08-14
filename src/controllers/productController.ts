import { Request, Response } from 'express';
import { ProductService } from '../services/productService';

class ProductController {
    private productService: ProductService;

    constructor() {
        this.productService = new ProductService();
    }

    public async addProduct(req: Request, res: Response): Promise<void> {
        try {
            const productData = req.body;
            const newProduct = await this.productService.addProduct(productData);
            res.status(201).json(newProduct);
        } catch (error) {
            res.status(500).json({ message: 'Error adding product', error });
        }
    }

    public async updateInventory(req: Request, res: Response): Promise<void> {
        try {
            const { productId } = req.params;
            const inventoryData = req.body;
            const updatedInventory = await this.productService.updateInventory(Number(productId), inventoryData);
            res.status(200).json(updatedInventory);
        } catch (error) {
            res.status(500).json({ message: 'Error updating inventory', error });
        }
    }
}

export default ProductController;