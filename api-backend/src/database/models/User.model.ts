import { BelongsToGetAssociationMixin, Model } from "sequelize";
import db from '../connection';
import sequelize from 'sequelize';
import type Customer from "./Customer.model";

class User extends Model {
    declare id: number;
    declare username: string;
    declare email: string;
    declare passwordHash: string;
    declare nome: string;
    declare customerId: number | null;
    declare createdAt: Date;
    declare updatedAt: Date;

    // mixin gerado pelo Sequelize para navegar a associação
    declare getCustomer: BelongsToGetAssociationMixin<Customer>;

    static associate(models: any) {
        User.belongsTo(models.Customer, { foreignKey: 'customerId', as: 'customer' });
    }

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
    passwordHash: {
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
    },
    customerId: {
        type: sequelize.INTEGER,
        allowNull: true,                 // null = user sem customer vinculado
        references: { model: 'customers', key: 'id' }
    },
}, { sequelize: db, modelName: 'User', tableName: 'users', underscored: true }
);



export default User;
