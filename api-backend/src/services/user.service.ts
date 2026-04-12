import { ModelStatic, CreationAttributes, WhereOptions } from "sequelize";
import User from "../database/models/User.model";
import { UserFilters } from "../types/user.types";
import { operatorMap } from "../types/filters";
import argon2 from 'argon2';


class UserService {
    private model: ModelStatic<User> = User;

    public async get() {
        const users = await this.model.findAll();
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
            console.error("Error hashing password:", err);
            throw new Error("Error hashing password");
        });


        const newUser = await this.model.create(user).catch(err => {
            console.error("Error creating user:", err);
            throw new Error("Error creating user");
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

        await existingUser.update(user).catch(err => {
            console.error("Error updating user:", err);
            throw new Error("Error updating user");
        });

        return { status: 200, data: existingUser };
    }


    public async search(filter: UserFilters) {
        const where: WhereOptions = {};

        if (filter.nome !== undefined) {
            const op = operatorMap[filter.nomeOper ?? 'eq'];
            where['nome'] = { [op]: filter.nome };
        }

        if (filter.email !== undefined) {
            const op = operatorMap[filter.emailOper ?? 'eq'];
            where['email'] = { [op]: filter.email };
        }

        if (filter.username !== undefined) {
            const op = operatorMap[filter.usernameOper ?? 'eq'];
            where['username'] = { [op]: filter.username };
        }

        const users = await this.model.findAll({ where });
        return { status: 200, data: users };
    }

}

export default UserService;