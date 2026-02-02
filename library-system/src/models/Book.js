import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  category: String,
  available: Boolean
});

export default mongoose.model("Book", bookSchema);
