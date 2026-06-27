const express = require("express");
const router = express.Router();

const Task = require("../models/task");




router.post("/", async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;