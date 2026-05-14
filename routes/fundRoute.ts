import { Router } from "express";
import {
  createNewMutualFund,
  getAllMutualFunds,
  updateMutualFundNav,
} from "../controller/fundController";
import authMiddleware from "../middleware/authMiddleware";

const router = Router();

router.post("/", authMiddleware, createNewMutualFund);
router.get("/", getAllMutualFunds);
router.put("/:fundId/nav", authMiddleware, updateMutualFundNav);

export default router;
