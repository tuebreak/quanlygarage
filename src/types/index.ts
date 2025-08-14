import { Request } from 'express';

export interface AuthenticatedRequest extends Request {
    user?: any;
}

export interface User {
    userId: string;
    username: string;
    passwordHash: string;
    role: string;
}

export interface Product {
    productId: string;
    sku: string;
    name: string;
    description: string;
    brand: string;
    price: number;
}

export interface Inventory {
    inventoryId: string;
    productId: string;
    locationId: string;
    quantity: number;
}