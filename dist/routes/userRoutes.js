"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = __importDefault(require("../controllers/userController"));
const router = (0, express_1.Router)();
const userController = new userController_1.default();
// Route to create a new user
router.post('/users', userController.createUser);
// Route to retrieve user information
router.get('/users/:id', (req, res) => userController.getUser(req, res));
exports.default = router;
