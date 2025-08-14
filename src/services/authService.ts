import { User } from '../models/user';
import jwt from 'jsonwebtoken';

export class AuthService {
    private users: User[] = []; // This would typically be fetched from a database

    async register(username: string, password: string): Promise<User> {
        const userExists = this.users.find(user => user.username === username);
        if (userExists) {
            throw new Error('User already exists');
        }

        const newUser: User = {
            userId: String(this.users.length + 1), // Simple ID generation, now as string
            username,
            passwordHash: this.hashPassword(password),
            role: 'user' // Default role
        };

        this.users.push(newUser);
        return newUser;
    }

    async login(username: string, password: string): Promise<string> {
        const user = this.users.find(user => user.username === username);
        if (!user || !this.verifyPassword(password, user.passwordHash)) {
            throw new Error('Invalid credentials');
        }

        return this.generateToken(user);
    }

    private hashPassword(password: string): string {
        // Implement hashing logic here (e.g., bcrypt)
        return password; // Placeholder
    }

    private verifyPassword(password: string, hash: string): boolean {
        // Implement password verification logic here (e.g., bcrypt)
        return password === hash; // Placeholder
    }

    private generateToken(user: User): string {
        const payload = { userId: user.userId, username: user.username, role: user.role };
        return jwt.sign(payload, 'your_jwt_secret', { expiresIn: '1h' });
    }
}