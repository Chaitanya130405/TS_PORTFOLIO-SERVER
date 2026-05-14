import { Request, Response, NextFunction } from "express";
import { verifyJWT } from "../utility/authManager";

export interface AuthRequest extends Request {
  user?: any;
}

const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const token = req.cookies.token;

  if (!token) {
    res.status(401).json({ message: "No token" });
    return;
  }

  const payload = verifyJWT(token);

  if (!payload) {
    res.status(401).json({ message: "Invalid/expired token" });
    return;
  }

  req.user = payload;

  next();
};

export default authMiddleware;
