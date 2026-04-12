import { ModelStatic, CreationAttributes, WhereOptions } from "sequelize";
import User from "../database/models/User.model";
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';

class AuthService {
    private model: ModelStatic<User> = User;

    public async authenticate(username: string, password: string) {
        const user = await this.model.findOne({ where: { username } });
        if (!user) {
            return { status: 404, data: { message: "User not found" } };
        }

        try {
            if (!await argon2.verify(user.passwordHash, password)) {
                return { status: 401, data: { message: "Invalid credentials" } };
            }
        } catch (err) {
            console.error("Error verifying password:", err);
            return { status: 500, data: { message: "Error verifying password" } };
        }

        // 2. Gerar o Payload do JWT
        const payload = {
            sub: user.id, // 'sub' (subject) é um padrão para o ID do usuário
            email: user.email,
            username: user.username,
        };

        // 3. Assinar o Token
        const JWT_SECRET = process.env.JWT_SECRET;
        if (!JWT_SECRET) {
            throw new Error("JWT_SECRET environment variable is not set");
        }

        const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN ?? '2h') as jwt.SignOptions['expiresIn'];

        const token = jwt.sign(payload, JWT_SECRET, {
            expiresIn: JWT_EXPIRES_IN,
            algorithm: 'HS256'
        });

        const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
        if (!JWT_REFRESH_SECRET) {
            throw new Error("JWT_REFRESH_SECRET environment variable is not set");
        }
        const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, {
            expiresIn: '24h',
            algorithm: 'HS256'
        });

        return { status: 200, data: { message: "Authenticated successfully", token, refreshToken } };
    }

    public async refreshToken(oldToken: string) {
        const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
        if (!JWT_REFRESH_SECRET) {
            throw new Error("JWT_REFRESH_SECRET environment variable is not set");
        }

        let decoded: jwt.JwtPayload;
        try {
            decoded = jwt.verify(oldToken, JWT_REFRESH_SECRET) as jwt.JwtPayload;
        } catch {
            return { status: 401, data: { message: "Invalid or expired token" } };
        }

        const user = await this.model.findOne({
            where: {
                id: decoded.sub,
                email: decoded.email,
                username: decoded.username,
            },
        });

        if (!user) {
            return { status: 401, data: { message: "User not found or token mismatch" } };
        }

        const payload = {
            sub: user.id,
            email: user.email,
            username: user.username,
        };

        const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN ?? '2h') as jwt.SignOptions['expiresIn'];

        const JWT_SECRET = process.env.JWT_SECRET;
        if (!JWT_SECRET) {
            throw new Error("JWT_SECRET environment variable is not set");
        }

        const token = jwt.sign(payload, JWT_SECRET, {
            expiresIn: JWT_EXPIRES_IN,
            algorithm: 'HS256'
        });

        const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, {
            expiresIn: '24h',
            algorithm: 'HS256'
        });

        return { status: 200, data: { message: "Token refreshed successfully", token, refreshToken } };
    }

}

export default AuthService;