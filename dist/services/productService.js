"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
class ProductService {
    constructor() {
        this.products = [];
        this.inventory = [];
    }
    addProduct(product) {
        this.products.push(product);
        return product;
    }
    updateInventory(productId, quantity) {
        const inventoryItem = this.inventory.find(item => item.productId === productId);
        if (inventoryItem) {
            inventoryItem.quantity += quantity;
            return inventoryItem;
        }
        else {
            const newInventoryItem = {
                inventoryId: this.inventory.length + 1,
                productId: productId,
                locationId: 1,
                quantity: quantity
            };
            this.inventory.push(newInventoryItem);
            return newInventoryItem;
        }
    }
    getProducts() {
        return this.products;
    }
    getInventory() {
        return this.inventory;
    }
}
exports.ProductService = ProductService;
