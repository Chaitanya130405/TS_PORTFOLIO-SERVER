import { Request, Response } from "express";
import {
  createSIP,
  getSIPById,
  getTransactions,
  processSIP,
  getAllTransactions
} from "../models/sipModel";

export const createSIPHandler = async (req: Request, res: Response): Promise<void> => {
    try {
        const sip = await createSIP(req.body);
        res.status(201).json(sip);
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
};

export const getSIP = async (req: Request, res: Response): Promise<void> => {
    try {
        const sipId = parseInt(req.params.sipId, 10);
        const sip = await getSIPById(sipId);
        res.status(200).json(sip);
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
};

export const getSIPTransactions = async (req: Request, res: Response): Promise<void> => {
    try {
        const sipId = parseInt(req.params.sipId, 10);
        const data = await getTransactions(sipId);
        res.status(200).json(data);
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
};

export const monthlySIPTransaction = async (req: Request, res: Response): Promise<void> => {
    try {
        const sipId = parseInt(req.params.sipId, 10);
        const result = await processSIP(sipId);
        res.status(200).json({ message: "SIP processed", result });
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
};

export const getAllSIPTransactions = async (req: Request, res: Response): Promise<void> => {
    try {
        const data = await getAllTransactions();
        res.status(200).json(data);
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
};
