import { Operators } from './filters';

export interface UserFilters {
    nome?: string
    nomeOper?: Operators
    email?: string
    emailOper?: Operators
    username?: string
    usernameOper?: Operators
}
