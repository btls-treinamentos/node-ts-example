import { ModelStatic, CreationAttributes, WhereOptions, ValidationError } from "sequelize";
import Customer from "../database/models/Customer.model";
import { CustomerFilters } from "../types/customer.types";
import { operatorMap, PaginationFilters } from "../types/filters";

class CustomerService {
    private model: ModelStatic<Customer> = Customer;

    public async get(pagination: PaginationFilters) {
        const customers = await this.model.findAndCountAll({
            offset: pagination?.offset,
            limit: pagination?.limit,
        });
        return { status: 200, data: customers };
    }

    public async getById(id: string) {
        const customer = await this.model.findByPk(id);
        if (!customer) {
            return { status: 404, data: { message: "Customer not found" } };
        }
        return { status: 200, data: customer };
    }

    public async create(customer: CreationAttributes<Customer>) {
        const newCustomer = await this.model.create(customer).catch((error: unknown) => {
            if (error instanceof ValidationError) {
                const messages = error.errors.map(e => e.message).join(', ')
                throw new Error(messages)
            }
            throw new Error(`Error creating customer: ${(error as Error).message}`);
        });
        return { status: 201, data: newCustomer };
    }

    public async update(id: string, customer: Partial<CreationAttributes<Customer>>) {
        const existing = await this.model.findByPk(id);
        if (!existing) {
            return { status: 404, data: { message: "Customer not found" } };
        }
        await existing.update(customer).catch((error: unknown) => {
            if (error instanceof ValidationError) {
                const messages = error.errors.map(e => e.message).join(', ')
                throw new Error(messages)
            }
            throw new Error(`Error updating customer: ${(error as Error).message}`);
        });
        return { status: 200, data: existing };
    }

    public async delete(id: string) {
        const existing = await this.model.findByPk(id);
        if (!existing) {
            return { status: 404, data: { message: "Customer not found" } };
        }
        await existing.destroy();
        return { status: 204, data: null };
    }

    public async search(filter: CustomerFilters, pagination?: PaginationFilters) {
        const where: WhereOptions = {};

        const filterFields = ['id', 'nome', 'email', 'cpfCnpj', 'cidade', 'estado'] as const;

        for (const field of filterFields) {
            if (filter[field] === undefined) continue;
            const operKey = `${field}Oper` as keyof CustomerFilters;
            const op = operatorMap[(filter[operKey] as string ?? 'eq') as keyof typeof operatorMap];
            where[field] = { [op]: filter[field] };
        }

        const customers = await this.model.findAndCountAll({
            offset: pagination?.offset,
            limit: pagination?.limit,
            where: where,
        });



        return { status: 200, data: customers };
    }
}

export default CustomerService;
