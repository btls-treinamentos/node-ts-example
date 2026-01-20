import { NextFunction, Request, Response } from "express";
import UserService from "../services/user.service";

class UserController {
    private userService = new UserService();

    public async getUsers(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await this.userService.get();
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }
}

export default UserController;