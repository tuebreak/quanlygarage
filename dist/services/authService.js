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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class AuthService {
    constructor() {
        this.users = []; // This would typically be fetched from a database
    }
    register(username, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const userExists = this.users.find(user => user.username === username);
            if (userExists) {
                throw new Error('User already exists');
            }
            const newUser = {
                userId: String(this.users.length + 1),
                username,
                passwordHash: this.hashPassword(password),
                role: 'user' // Default role
            };
            this.users.push(newUser);
            return newUser;
        });
    }
    login(username, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = this.users.find(user => user.username === username);
            if (!user || !this.verifyPassword(password, user.passwordHash)) {
                throw new Error('Invalid credentials');
            }
            return this.generateToken(user);
        });
    }
    hashPassword(password) {
        // Implement hashing logic here (e.g., bcrypt)
        return password; // Placeholder
    }
    verifyPassword(password, hash) {
        // Implement password verification logic here (e.g., bcrypt)
        return password === hash; // Placeholder
    }
    generateToken(user) {
        const payload = { userId: user.userId, username: user.username, role: user.role };
        return jsonwebtoken_1.default.sign(payload, 'your_jwt_secret', { expiresIn: '1h' });
    }
}
exports.AuthService = AuthService;
