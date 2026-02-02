import Inventory from "../models/Inventory.js";

export const getInventory = async (_, res) => {
  res.json(await Inventory.find());
};

export const getItem = async (req, res) => {
  res.json(await Inventory.findById(req.params.id));
};

export const addItem = async (req, res) => {
  res.json(await Inventory.create(req.body));
};

export const updateItem = async (req, res) => {
  res.json(await Inventory.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};
