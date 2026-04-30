import { NextFunction, Request, Response } from "express";
import CustomerService from "../services/customer.service";
import { PaginationFilters } from "../types/filters";
import { CustomerFilters } from "../types/customer.types";

class CustomerController {
    private customerService = new CustomerService();

    public async getCustomers(req: Request, res: Response, next: NextFunction) {
        try {
            const pagination: PaginationFilters = {
                offset: parseInt(req.query.offset as string) || 0,
                limit: parseInt(req.query.limit as string) || 10,
            };
            const result = await this.customerService.get(pagination);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async getCustomerById(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await this.customerService.getById(req.params.id.toString());
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async createCustomer(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await this.customerService.create(req.body);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async updateCustomer(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await this.customerService.update(req.params.id.toString(), req.body);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async deleteCustomer(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await this.customerService.delete(req.params.id.toString());
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async searchCustomers(req: Request, res: Response, next: NextFunction) {
        try {
            const pagination: PaginationFilters = {
                offset: parseInt(req.query.offset as string) || 0,
                limit: parseInt(req.query.limit as string) || 10,
            };
            const result = await this.customerService.search(req.body as CustomerFilters, pagination);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }
}

export default CustomerController;
