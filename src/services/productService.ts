import { Product } from '../models/product';
import { Inventory } from '../models/inventory';

export class ProductService {
    private products: Product[] = [];
    private inventory: Inventory[] = [];

    public addProduct(product: Product): Product {
        this.products.push(product);
        return product;
    }

    public updateInventory(productId: number, quantity: number): Inventory | null {
        const inventoryItem = this.inventory.find(item => item.productId === productId);
        if (inventoryItem) {
            inventoryItem.quantity += quantity;
            return inventoryItem;
        } else {
            const newInventoryItem: Inventory = {
                inventoryId: this.inventory.length + 1,
                productId: productId,
                locationId: 1, // Assuming a default location
                quantity: quantity
            };
            this.inventory.push(newInventoryItem);
            return newInventoryItem;
        }
    }

    public getProducts(): Product[] {
        return this.products;
    }

    public getInventory(): Inventory[] {
        return this.inventory;
    }
}