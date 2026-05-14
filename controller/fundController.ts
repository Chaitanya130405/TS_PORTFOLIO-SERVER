import { Request, Response } from "express";
import { createFund, getAllFunds, updateNAV } from "../models/fundModel";

export const createNewMutualFund = async (req: Request, res: Response): Promise<void> => {
    try {
        const fund = await createFund(req.body);
        res.status(201).json(fund);
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
};

export const getAllMutualFunds = async (req: Request, res: Response): Promise<void> => {
    try {
        const funds = await getAllFunds();
        res.status(200).json(funds);
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
};

export const updateMutualFundNav = async (req: Request, res: Response): Promise<void> => {
    try {
        const fundId = parseInt(req.params.fundId, 10);
        const { nav } = req.body;

        const result = await updateNAV(fundId, nav);

        res.status(200).json({ message: "NAV updated", result });
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
};
