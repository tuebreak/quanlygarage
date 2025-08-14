import { Request, Response } from 'express';
import { UserService } from '../services/userService';

class UserController {
    private userService: UserService;

    constructor() {
        this.userService = new UserService();
    }

    public async createUser(req: Request, res: Response): Promise<void> {
        try {
            const userData = req.body;
            // Sửa lỗi truyền thiếu tham số cho createUser (UserService nhận 3 tham số: username, password, role)
            const { username, password, role } = userData;
            const newUser = await this.userService.createUser(username, password, role);
            res.status(201).json(newUser);
        } catch (error) {
            res.status(400).json({ message: (error as Error).message });
        }
    }

    public async getUser(req: Request, res: Response): Promise<void> {
        try {
            const userId = req.params.id;
            const user = await this.userService.getUserById(userId);
            if (user) {
                res.status(200).json(user);
            } else {
                res.status(404).json({ message: 'User not found' });
            }
        } catch (error) {
            res.status(400).json({ message: (error as Error).message });
        }
    }
}

export default UserController;