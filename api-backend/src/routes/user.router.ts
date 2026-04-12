import { Router } from "express";
import UserController from "../controllers/user.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const controller = new UserController();
const userRouter = Router();

userRouter.use("/user", authMiddleware);

userRouter.get("/user", controller.getUsers.bind(controller));

userRouter.get("/user/:id", controller.getUsersById.bind(controller));

userRouter.put("/user/:id", controller.updateUser.bind(controller));

userRouter.post("/user", controller.createUser.bind(controller));

userRouter.post("/user/search", controller.searchUsers.bind(controller));

export default userRouter;