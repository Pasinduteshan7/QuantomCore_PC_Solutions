import express from "express";
import CartItem from "../models/CartItem.js";

const router = express.Router();

// Helpers
const parseLkrStringToNumber = (str) => {
  // Accepts "LKR 285,000" or "285,000" or "LKR285000"
  const clean = String(str).replace(/[^0-9]/g, "");
  return Number(clean || 0);
};
const formatLkr = (n) => `LKR ${Number(n).toLocaleString()}`;

// GET all cart items
router.get("/", async (_req, res) => {
  const items = await CartItem.find().sort({ createdAt: 1 }).lean();
  // decorate with formatted prices to keep your existing UI simple
  const decorated = items.map((it) => ({
    ...it,
    unitPriceFormatted: formatLkr(it.unitPrice),
    totalPriceFormatted: formatLkr(it.unitPrice * it.quantity),
  }));
  res.json(decorated);
});

// ADD item to cart (merges by itemCode if exists)
router.post("/", async (req, res) => {
  const { itemCode, name, price, quantity = 1, image } = req.body;

  const unitPrice =
    typeof price === "number" ? price : parseLkrStringToNumber(price);

  let item = await CartItem.findOne({ itemCode });

  if (item) {
    item.quantity += Number(quantity) || 1;
    await item.save();
  } else {
    item = await CartItem.create({
      itemCode,
      name,
      unitPrice,
      quantity: Number(quantity) || 1,
      image,
    });
  }

  const obj = item.toObject();
  res.json({
    ...obj,
    unitPriceFormatted: formatLkr(obj.unitPrice),
    totalPriceFormatted: formatLkr(obj.unitPrice * obj.quantity),
  });
});

// SET quantity (if quantity < 1, delete)
router.put("/:id", async (req, res) => {
  const { quantity } = req.body;
  if (!Number(quantity) || Number(quantity) < 1) {
    await CartItem.findByIdAndDelete(req.params.id);
    return res.json({ _id: req.params.id, removed: true });
  }

  const item = await CartItem.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });

  item.quantity = Number(quantity);
  await item.save();

  const obj = item.toObject();
  res.json({
    ...obj,
    unitPriceFormatted: formatLkr(obj.unitPrice),
    totalPriceFormatted: formatLkr(obj.unitPrice * obj.quantity),
  });
});

// REMOVE item
router.delete("/:id", async (req, res) => {
  await CartItem.findByIdAndDelete(req.params.id);
  res.json({ _id: req.params.id, removed: true });
});

// OPTIONAL: Clear cart
router.delete("/", async (_req, res) => {
  await CartItem.deleteMany({});
  res.json({ cleared: true });
});

export default router;
