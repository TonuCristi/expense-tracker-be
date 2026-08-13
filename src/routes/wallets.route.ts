import { Router } from "express";

import {
  addWallet,
  deleteWallet,
  editWallet,
  getWallets,
} from "../controllers/wallets.controller.js";

const router = Router();

router.post("/", addWallet);

router.put("/:walletId", editWallet);

router.delete("/:walletId", deleteWallet);

router.get("/", getWallets);

export default router;
