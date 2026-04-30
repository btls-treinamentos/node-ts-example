import sequelize from '../connection';
import fs from 'fs';
import path from 'path';

const db: { [key: string]: any } = {};

fs.readdirSync(__dirname)
    .filter(file =>
        file.endsWith('.model.ts') || file.endsWith('.model.js')
    )
    .forEach(file => {
        const model = require(path.join(__dirname, file)).default;
        db[model.name] = model;
    });

Object.keys(db).forEach(modelName => {
    if (typeof db[modelName].associate === 'function') {
        db[modelName].associate(db);
    }
});

export { db };
export default sequelize;
