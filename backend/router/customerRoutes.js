// routes/customerRoutes.js
const express = require("express");
const Customer = require("../models/Customer");

const router = express.Router();

router.post("/", async (req, res) => {
  const customer = await Customer.create(req.body);
  res.json(customer);
});

router.get("/", async (req, res) => {
  res.json(await Customer.find());
});

router.put("/:id", async (req, res) => {
  res.json(await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

router.delete("/:id", async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;