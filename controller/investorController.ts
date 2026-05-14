import { Request, Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import {
  createInvestor,
  getInvestorById,
  getHoldings,
  getNetworth
} from "../models/investorModel";

export const createInvestorHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const investor = await createInvestor(req.body);
    res.status(201).json(investor);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getInvestor = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const investorId = req.user.investor_id;
    const investor = await getInvestorById(investorId);
    res.status(200).json(investor);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getInvestorHoldings = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const investorId = req.user.investor_id;
    const data = await getHoldings(investorId);
    res.status(200).json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getInvestorNetworth = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const investorId = req.user.investor_id;
    const data = await getNetworth(investorId);
    res.status(200).json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
