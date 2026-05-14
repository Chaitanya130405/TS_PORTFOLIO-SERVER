import { Request, Response } from "express";
import { signJWT } from "../utility/authManager";
import { findUserByEmail } from "../models/authModel";

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  try {
    const user = await findUserByEmail(email);

    if (!user) {
      res.status(401).json({ message: "Invalid email" });
      return;
    }

    if (user.password_hash !== password) {
      res.status(401).json({ message: "Invalid password" });
      return;
    }

    const token = signJWT({
      investor_id: user.investor_id,
      email: user.email
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    res.json({ user });

  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const logout = (req: Request, res: Response): void => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
};
