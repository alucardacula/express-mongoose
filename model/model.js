import mongoose from "mongoose";

//DEFINE AUTHOR SCHEMA
const authorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
  books: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
    },
  ],
});

//DEFINE BOOK SCHEMA
const bookSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  publishedDate: {
    type: String,
  },
  category: {
    type: [String],
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Author",
  },
});

//CREATE MODEL
const Book = mongoose.model("Book", bookSchema);
const Author = mongoose.model("Author", authorSchema);

export { Book, Author };
