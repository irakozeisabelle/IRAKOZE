// routes/saleRoutes.js
const express = require("express");
const Sale = require("../models/Sale");
const Product = require("../models/Product");

const router = express.Router();

router.post("/", async (req, res) => {
  const { customer, items } = req.body;

  let totalAmount = 0;

  for (let item of items) {
    const product = await Product.findById(item.product);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stock < item.quantity) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    // Reduce stock
    product.stock -= item.quantity;
    await product.save();

    totalAmount += item.quantity * product.price;

    item.price = product.price;
  }

  const sale = await Sale.create({
    customer,
    items,
    totalAmount,
  });

  res.json(sale);
});

module.exports = router;
