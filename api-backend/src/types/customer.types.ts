import { Operators } from './filters';

export interface CustomerFilters {
    id?: number;
    idOper?: Operators;
    nome?: string;
    nomeOper?: Operators;
    email?: string;
    emailOper?: Operators;
    cpfCnpj?: string;
    cpfCnpjOper?: Operators;
    cidade?: string;
    cidadeOper?: Operators;
    estado?: string;
    estadoOper?: Operators;
}
