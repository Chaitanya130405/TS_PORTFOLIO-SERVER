import { Router } from "express";
import {
  createSIPHandler,
  getSIP,
  getSIPTransactions,
  monthlySIPTransaction,
  getAllSIPTransactions
} from "../controller/sipController";
import authMiddleware from "../middleware/authMiddleware";

const router = Router();

router.post("/", authMiddleware, createSIPHandler);
router.get("/transactions", authMiddleware, getAllSIPTransactions);
router.get("/:sipId", authMiddleware, getSIP);
router.get("/:sipId/transactions", authMiddleware, getSIPTransactions);
router.post("/:sipId/process", authMiddleware, monthlySIPTransaction);

export default router;
