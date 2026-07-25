import { Request, Response } from "express";
import { ZodError } from "zod";

import { verifyToken } from "../utils/verifyToken.js";
import { WalletModel } from "../models/wallet.model.js";
import { walletSchema } from "../schemas/wallet.schema.js";

export async function addWallet(req: Request, res: Response) {
  const body = req.body;

  try {
    const token = req.cookies.token;

    const decoded = verifyToken(token);

    const userId = decoded.id;

    await walletSchema.parseAsync(body);

    const newWallet = await WalletModel.create({ ...body, userId });

    const wallet = {
      id: newWallet._id,
      name: newWallet.name,
      currency: newWallet.currency,
      balance: newWallet.balance,
      createdAt: newWallet.createdAt,
    };

    res.status(201).json({ wallet, message: "Wallet added successfully!" });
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

export async function deleteWallet(req: Request, res: Response) {
  const walletId = req.params.walletId;

  try {
    const token = req.cookies.token;

    const decoded = verifyToken(token);

    const userId = decoded.id;

    const foundWallet = await WalletModel.findOne({ _id: walletId, userId });

    if (!foundWallet) {
      throw new Error("Wallet not found!");
    }

    await WalletModel.findByIdAndDelete(walletId);

    res.status(201).json({ message: "Wallet deleted successfully!" });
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
export async function editWallet(req: Request, res: Response) {
  const walletId = req.params.walletId;
  const body = req.body;

  try {
    const token = req.cookies.token;

    const decoded = verifyToken(token);

    const userId = decoded.id;

    const foundWallet = await WalletModel.findOne({ _id: walletId, userId });

    if (!foundWallet) {
      throw new Error("Wallet not found!");
    }

    await walletSchema.parseAsync(body);

    // await WalletModel.findByIdAndDelete(walletId);

    res.status(201).json({ message: "Wallet edited successfully!" });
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
  try {
    const token = req.cookies.token;

    const decoded = verifyToken(token);

    const userId = decoded.id;

    const foundWallets = await WalletModel.find({ userId }).lean();

    const mappedWallets = foundWallets.map((wallet) => ({
      id: wallet._id,
      name: wallet.name,
      currency: wallet.currency,
      balance: wallet.balance,
      createdAt: wallet.createdAt,
    }));

    res.status(201).json({ wallets: mappedWallets });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Something went wrong!" });
  }
}
