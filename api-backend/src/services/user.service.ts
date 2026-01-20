import { ModelStatic } from "sequelize";
import User from "../database/models/User.model";

class UserService {
    private model: ModelStatic<User> = User;

    public async get() {
        const users = await this.model.findAll();
        return { status: 200, data: users };
    }
}

export default UserService;