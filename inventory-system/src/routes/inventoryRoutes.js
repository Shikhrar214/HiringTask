import express from "express";
import auth from "../middleware/auth.js";
import role from "../middleware/role.js";
import {
  getInventory,
  getItem,
  addItem,
  updateItem
} from "../controllers/inventoryController.js";

const router = express.Router();

router.get("/inventory", getInventory);
router.get("/inventory/:id", getItem);
router.post("/inventory", auth, role("admin"), addItem);
router.put("/inventory/:id", auth, role("admin"), updateItem);

export default router;
