import { Router } from "express";
import userRouter from "./user.router";
import authRouter from "./auth.router";
import customerRouter from "./customer.router";

const router = Router();

router.use(userRouter)
router.use(authRouter)
router.use(customerRouter)

export default router;