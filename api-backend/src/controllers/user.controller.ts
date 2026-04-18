import { NextFunction, Request, Response } from "express";
import UserService from "../services/user.service";
import { PaginationFilters } from "../types/filters";
import { UserFilters } from "../types/user.types";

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
            const pagination: PaginationFilters = {
                offset: parseInt(req.query.offset as string) || 0,
                limit: parseInt(req.query.limit as string) || 10,
            };


            const result = await this.userService.get(pagination);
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

        try {
            const result = await this.userService.update(req.params.id.toString(), req.body);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async searchUsers(req: Request, res: Response, next: NextFunction) {
        try {

            const pagination: PaginationFilters = {
                offset: parseInt(req.query.offset as string) || 0,
                limit: parseInt(req.query.limit as string) || 10,
            };

            const result = await this.userService.search(req.body as UserFilters, pagination);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }
}

export default UserController;