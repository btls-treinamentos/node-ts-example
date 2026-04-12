import { NextFunction, Request, Response } from "express";
import UserService from "../services/user.service";

class UserController {
    private userService = new UserService();

    public async getUsersById(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await this.userService.getById(req.params.id.toString());
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async getUsers(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await this.userService.get();
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async createUser(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await this.userService.create(req.body);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async updateUser(req: Request, res: Response, next: NextFunction) {
        console.log("Updating user with ID:", req.params.id);
        try {
            const result = await this.userService.update(req.params.id.toString(), req.body);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async searchUsers(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await this.userService.search(req.body as any);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }
}

export default UserController;