import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({
  productName: String,
  category: String,
  price: Number,
  stock: Number
});

export default mongoose.model("Inventory", inventorySchema);
