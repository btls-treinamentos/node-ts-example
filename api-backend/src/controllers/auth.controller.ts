import { NextFunction, Request, Response } from "express";
import AuthService from "../services/auth.service";

class AuthController {
    private authService = new AuthService();

    public async authenticate(req: Request, res: Response, next: NextFunction) {
        console.log(req)

        try {

            if (!req.body || !req.body.username || !req.body.password) {
                return res.status(400).json({ message: "username e password são obrigatórios ou Content-type inválido" });
            }
            const result = await this.authService.authenticate(req.body.username, req.body.password);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

    public async refreshToken(req: Request, res: Response, next: NextFunction) {
        try {
            const { refreshToken } = req.body;
            if (!refreshToken) {
                return res.status(401).json({ message: "Missing refreshToken in request body" });
            }

            const token = refreshToken;
            const result = await this.authService.refreshToken(token);
            return res.status(result.status).json(result.data);
        } catch (error) {
            next(error);
        }
    }

}

export default AuthController;