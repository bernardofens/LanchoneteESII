import { Router } from "express";
import { orderController } from "../controllers/order.controller";

const orderRoutes = Router();

orderRoutes.post("/", (req, res) => orderController.create(req, res));
orderRoutes.get("/", (req, res) => orderController.findAll(req, res));
orderRoutes.get("/:id", (req, res) => orderController.findById(req, res));
orderRoutes.put("/:id", (req, res) => orderController.update(req, res));
orderRoutes.delete("/:id", (req, res) => orderController.delete(req, res));

export { orderRoutes };
