"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const uuid_1 = require("uuid");
class UserService {
    constructor() {
        this.users = [];
    }
    createUser(username, password, role) {
        const newUser = {
            userId: (0, uuid_1.v4)(),
            username,
            passwordHash: this.hashPassword(password),
            role
        };
        this.users.push(newUser);
        return newUser;
    }
    getUserById(userId) {
        return this.users.find(user => user.userId === userId);
    }
    getAllUsers() {
        return this.users;
    }
    hashPassword(password) {
        // Implement password hashing logic here
        return password; // Placeholder, replace with actual hashing
    }
}
exports.UserService = UserService;
