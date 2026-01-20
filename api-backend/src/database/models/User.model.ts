import { Model } from "sequelize";
import db from '.';
import sequelize from 'sequelize';

class User extends Model {
    declare id: number;
    declare username: string;
    declare email: string;
    declare passwordHash: string;
    declare nome: string;
    declare createdAt: Date;
    declare updatedAt: Date;

}

User.init({
    id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: sequelize.INTEGER
    },
    username: {
        type: sequelize.STRING,
        allowNull: false,
        unique: true
    },
    email: {
        type: sequelize.STRING,
        allowNull: false,
        unique: true
    },
    nome: {
        type: sequelize.STRING,
        allowNull: false
    },
    password_hash: {
        type: sequelize.STRING,
        allowNull: false
    },
    createdAt: {
        allowNull: false,
        type: sequelize.DATE,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
    },
    updatedAt: {
        allowNull: false,
        type: sequelize.DATE,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
    }
}, { sequelize: db, modelName: 'User', tableName: 'users', underscored: true }
);

export default User;