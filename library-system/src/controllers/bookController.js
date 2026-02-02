import Book from "../models/Book.js";

export const getBooks = async (_, res) => {
  res.json(await Book.find());
};

export const getBook = async (req, res) => {
  res.json(await Book.findById(req.params.id));
};

export const addBook = async (req, res) => {
  res.json(await Book.create(req.body));
};

export const updateBook = async (req, res) => {
  res.json(await Book.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};
