import { Router } from "express";

import { addWallet, getWallets } from "../controllers/wallets.controller.js";

const router = Router();

router.post("/", addWallet);

router.get("/", getWallets);

export default router;
