import { Op } from "sequelize";

export type Operators =
    | 'eq'          // igual
    | 'ne'          // diferente
    | 'gt'          // maior que
    | 'gte'         // maior ou igual
    | 'lt'          // menor que
    | 'lte'         // menor ou igual
    | 'like'        // LIKE '%valor%'
    | 'notLike'     // NOT LIKE
    | 'startsWith'  // LIKE 'valor%'
    | 'endsWith'    // LIKE '%valor'
    | 'substring'   // LIKE '%valor%'
    | 'between'     // BETWEEN
    | 'notBetween'  // NOT BETWEEN
    | 'in'          // IN (lista)
    | 'notIn'       // NOT IN (lista)

export const operatorMap: Record<Operators, symbol> = {
    eq: Op.eq,
    ne: Op.ne,
    gt: Op.gt,
    gte: Op.gte,
    lt: Op.lt,
    lte: Op.lte,
    like: Op.like,
    notLike: Op.notLike,
    startsWith: Op.startsWith,
    endsWith: Op.endsWith,
    substring: Op.substring,
    between: Op.between,
    notBetween: Op.notBetween,
    in: Op.in,
    notIn: Op.notIn,
};


export interface PaginationFilters {
    offset: number;
    limit: number;
}
