import { Router } from "express";
import {
  createInvestorHandler,
  getInvestor,
  getInvestorHoldings,
  getInvestorNetworth
} from "../controller/investorController";
import authMiddleware from "../middleware/authMiddleware";

const router = Router();

router.post("/", authMiddleware, createInvestorHandler);
router.get("/me", authMiddleware, getInvestor);
router.get("/holdings", authMiddleware, getInvestorHoldings);
router.get("/networth", authMiddleware, getInvestorNetworth);

export default router;
