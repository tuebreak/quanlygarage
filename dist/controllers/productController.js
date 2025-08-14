"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const productService_1 = require("../services/productService");
class ProductController {
    constructor() {
        this.productService = new productService_1.ProductService();
    }
    addProduct(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const productData = req.body;
                const newProduct = yield this.productService.addProduct(productData);
                res.status(201).json(newProduct);
            }
            catch (error) {
                res.status(500).json({ message: 'Error adding product', error });
            }
        });
    }
    updateInventory(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { productId } = req.params;
                const inventoryData = req.body;
                const updatedInventory = yield this.productService.updateInventory(Number(productId), inventoryData);
                res.status(200).json(updatedInventory);
            }
            catch (error) {
                res.status(500).json({ message: 'Error updating inventory', error });
            }
        });
    }
}
exports.default = ProductController;
