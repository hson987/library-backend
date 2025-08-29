import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  availableCopies: Number
});

export default mongoose.model('Book', bookSchema);