import { User } from '../models/user';
import { v4 as uuidv4 } from 'uuid';

export class UserService {
    private users: User[] = [];

    public createUser(username: string, password: string, role: string): User {
        const newUser: User = {
            userId: uuidv4(),
            username,
            passwordHash: this.hashPassword(password),
            role
        };
        this.users.push(newUser);
        return newUser;
    }

    public getUserById(userId: string): User | undefined {
        return this.users.find(user => user.userId === userId);
    }

    public getAllUsers(): User[] {
        return this.users;
    }

    private hashPassword(password: string): string {
        // Implement password hashing logic here
        return password; // Placeholder, replace with actual hashing
    }
}