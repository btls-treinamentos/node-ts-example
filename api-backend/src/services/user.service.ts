import { ModelStatic, CreationAttributes, WhereOptions, ValidationError } from "sequelize";
import User from "../database/models/User.model";
import { UserFilters } from "../types/user.types";
import { operatorMap, PaginationFilters } from "../types/filters";
import argon2 from 'argon2';


class UserService {
    private model: ModelStatic<User> = User;

    public async get(pagination: PaginationFilters) {
        //const users = await this.model.findAll();
        const users = await this.model.findAndCountAll({
            offset: pagination?.offset,
            limit: pagination?.limit,
        });

        console.log(pagination);

        return { status: 200, data: users };
    }



    public async getById(id: string) {
        const user = await this.model.findByPk(id);
        if (!user) {
            return { status: 404, data: { message: "User not found" } };
        }
        return { status: 200, data: user };
    }

    public async create(user: CreationAttributes<User>) {


        user.passwordHash = await argon2.hash(user.passwordHash).catch(err => {

            throw new Error("Error hashing password");
        });


        const newUser = await this.model.create(user).catch((error: unknown) => {
            if (error instanceof ValidationError) {
                const messages = error.errors.map(e => e.message).join(', ')
                throw new Error(messages)
            }
            throw new Error(`Error creating user: ${(error as Error).message}`);
        });

        return { status: 201, data: newUser };
    }

    public async update(id: string, user: Partial<CreationAttributes<User>>) {
        const existingUser = await this.model.findByPk(id);
        if (!existingUser) {
            return { status: 404, data: { message: "User not found" } };
        }

        if (user.passwordHash) {
            user.passwordHash = await argon2.hash(user.passwordHash).catch(err => {
                console.error("Error hashing password:", err);
                throw new Error("Error hashing password");
            });
        }

        await existingUser.update(user).catch((error: unknown) => {
            if (error instanceof ValidationError) {
                const messages = error.errors.map(e => e.message).join(', ')
                throw new Error(messages)
            }
            throw new Error(`Error updating user: ${(error as Error).message}`);
        });

        return { status: 200, data: existingUser };
    }


    public async search(filter: UserFilters, pagination?: PaginationFilters) {
        const where: WhereOptions = {};


        const filterFields = ['id', 'nome', 'email', 'username'] as const;

        for (const field of filterFields) {
            if (filter[field] === undefined) continue;
            const operKey = `${field}Oper` as keyof UserFilters;
            const op = operatorMap[(filter[operKey] as string ?? 'eq') as keyof typeof operatorMap];
            where[field] = { [op]: filter[field] };
        }

        //const users = await this.model.findAll({ where });

        const users = await this.model.findAndCountAll({
            offset: pagination?.offset,
            limit: pagination?.limit,
            where: where
        });



        return { status: 200, data: users };
    }

}

export default UserService;