import { Schema, model } from "mongoose";

const walletSchema = new Schema(
  {
    name: { type: String, required: true },
    currency: {
      type: String,
      enum: ["eur", "usd", "ron", "mdl"],
      required: true,
    },
    balance: { type: Number, required: true },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export const WalletModel = model("Wallet", walletSchema);
