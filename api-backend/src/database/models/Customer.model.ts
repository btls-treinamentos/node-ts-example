import { HasManyGetAssociationsMixin, Model } from "sequelize";
import db from '../connection';
import sequelize from 'sequelize';
import type User from "./User.model";

class Customer extends Model {
    declare id: number;
    declare nome: string;
    declare email: string;
    declare telefone: string;
    declare cpfCnpj: string;
    declare rua: string;
    declare numero: string;
    declare complemento: string | null;
    declare bairro: string;
    declare cidade: string;
    declare estado: string;
    declare cep: string;
    declare createdAt: Date;
    declare updatedAt: Date;


    declare getUsers: HasManyGetAssociationsMixin<User>;

    static associate(models: any) {
        Customer.hasMany(models.User, { foreignKey: 'customerId', as: 'users' });
    }

}

Customer.init({
    id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: sequelize.INTEGER
    },
    nome: {
        type: sequelize.STRING,
        allowNull: false
    },
    email: {
        type: sequelize.STRING,
        allowNull: false,
        unique: true
    },
    telefone: {
        type: sequelize.STRING,
        allowNull: false
    },
    cpfCnpj: {
        type: sequelize.STRING(18),
        allowNull: false,
        unique: true
    },
    rua: {
        type: sequelize.STRING,
        allowNull: false
    },
    numero: {
        type: sequelize.STRING(10),
        allowNull: false
    },
    complemento: {
        type: sequelize.STRING,
        allowNull: true
    },
    bairro: {
        type: sequelize.STRING,
        allowNull: false
    },
    cidade: {
        type: sequelize.STRING,
        allowNull: false
    },
    estado: {
        type: sequelize.STRING(2),
        allowNull: false
    },
    cep: {
        type: sequelize.STRING(9),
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
}, { sequelize: db, modelName: 'Customer', tableName: 'customers', underscored: true }
);




export default Customer;
