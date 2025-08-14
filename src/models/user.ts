export interface User {
    userId: string;
    username: string;
    passwordHash: string;
    role: string;
}

export class UserModel {
    constructor(public userId: string, public username: string, public passwordHash: string, public role: string) {}

    // Additional methods related to user can be added here
}