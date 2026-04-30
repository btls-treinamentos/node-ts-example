import { Router } from "express";
import CustomerController from "../controllers/customer.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const controller = new CustomerController();
const customerRouter = Router();

customerRouter.use("/customer", authMiddleware);

customerRouter.get("/customer", controller.getCustomers.bind(controller));

customerRouter.get("/customer/:id", controller.getCustomerById.bind(controller));

customerRouter.post("/customer", controller.createCustomer.bind(controller));

customerRouter.put("/customer/:id", controller.updateCustomer.bind(controller));

customerRouter.delete("/customer/:id", controller.deleteCustomer.bind(controller));

customerRouter.post("/customer/search", controller.searchCustomers.bind(controller));

export default customerRouter;
