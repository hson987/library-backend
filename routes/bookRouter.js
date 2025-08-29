import express from 'express';
import Book from '../models/books.js';
import Borrow from '../models/borrow.js';

const bookRouter = express.Router();


bookRouter.get('/', async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

//thêm sách
bookRouter.post('/', async (req, res) => {
  const { title, author, availableCopies } = req.body;
  const book = await Book.create({ title, author, availableCopies });
  res.json(book);
});

//mượn sách
bookRouter.post('/:id/borrow', async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book || book.availableCopies <= 0) {
    return res.status(400).json({ message: 'Sách đã hết!' });
  }
  book.availableCopies -= 1;
  await book.save();
  const borrow = await Borrow.create({ userId: req.user._id, bookId: book._id });
  res.json(borrow);
});

//trả sách
bookRouter.post('/:id/return', async (req, res) => {
  const borrow = await Borrow.findOne({ userId: req.user._id, bookId: req.params.id, returnDate: null });
  if (!borrow) return res.status(400).json({ message: 'Không tìm thấy lượt mượn' });
  
  borrow.returnDate = new Date();
  await borrow.save();

  const book = await Book.findById(req.params.id);
  book.availableCopies += 1;
  await book.save();

  res.json({ message: 'Trả sách thành công' });
});

export default bookRouter;
