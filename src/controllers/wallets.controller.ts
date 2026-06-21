import { Request, Response } from "express";
import { ZodError } from "zod";

import { verifyToken } from "../utils/verifyToken.js";

export async function addWallet(req: Request, res: Response) {
  const body = req.body;

  try {
    const token = req.cookies.token;

    const decoded = verifyToken(token);

    const userId = decoded.id;

    res.status(201).json({ message: "Wallet added successfully!" });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: error.issues[0].message });
    }

    if (error instanceof Error) {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Something went wrong!" });
  }
}

export async function getWallets(req: Request, res: Response) {
  const queryParams = req.query;

  try {
    const token = req.cookies.token;

    const decoded = verifyToken(token);

    const userId = decoded.id;

    res.status(201).json({ expenses: [] });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Something went wrong!" });
  }
}
