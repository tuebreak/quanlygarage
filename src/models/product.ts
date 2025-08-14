export interface Product {
    productId: number;
    sku: string;
    name: string;
    description: string;
    brand: string;
    price: number;
    createdAt?: Date;
    updatedAt?: Date;
}