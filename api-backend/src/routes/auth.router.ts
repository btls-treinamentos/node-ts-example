import { Router } from "express";
import AuthController from "../controllers/auth.controller";

const controller = new AuthController();
const authRouter = Router();

authRouter.post("/auth", controller.authenticate.bind(controller));
authRouter.post("/auth/refresh", controller.refreshToken.bind(controller));

export default authRouter;