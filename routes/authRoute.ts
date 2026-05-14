import { Router } from "express";
import { login, logout } from "../controller/authController";
import authMiddleware, { AuthRequest } from "../middleware/authMiddleware";
import { Response } from "express";

const router = Router();

router.post("/login", login);
router.post("/logout", logout);

router.get("/me", authMiddleware, (req: AuthRequest, res: Response) => {
  res.json({ user: req.user });
});

export default router;
