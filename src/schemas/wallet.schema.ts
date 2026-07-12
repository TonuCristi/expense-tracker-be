import z from "zod";

export const walletSchema = z.object({
  name: z.string().min(1, { message: "The name field is required!" }).max(60, {
    message: "The username should't be longer than 60 characters!",
  }),
  currency: z.enum(["eur", "usd", "ron", "mdl"], {
    error: (issue) =>
      !issue.input ? "Currency is required" : "Invalid currency",
  }),
  balance: z.number().min(0, { message: "The balance must be at least 0!" }),
});
