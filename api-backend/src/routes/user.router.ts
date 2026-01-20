import { Router } from "express";
import UserController from "../controllers/user.controller";

const controller = new UserController();
const userRouter = Router();

userRouter.get("/user", controller.getUsers.bind(controller));

export default userRouter;