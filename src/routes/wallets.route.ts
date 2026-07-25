import { Router } from "express";

import {
  addWallet,
  deleteWallet,
  getWallets,
} from "../controllers/wallets.controller.js";

const router = Router();

router.post("/", addWallet);

router.delete("/:walletId", deleteWallet);

router.get("/", getWallets);

export default router;
