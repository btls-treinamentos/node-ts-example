import { Operators } from './filters';

export interface UserFilters {
    id?: number
    idOper?: Operators
    nome?: string
    nomeOper?: Operators
    email?: string
    emailOper?: Operators
    username?: string
    usernameOper?: Operators
}


