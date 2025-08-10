const Book = require("./book.model");

const postABook = async (req,res) =>{
  try{
    const newBook = await Book({...req.body});
    await newBook.save()
    res.status(200).send({message: "Books posted successfully",book:newBook})
  } catch(error) {
    console.log("Error creating book",error)
     res.status(500).send({message: "Failed to create a book"})
  }
}

// get all books
const getAllBooks = async (req,res) =>{
    try {
      const books = await Book.find().sort({ createdAt: -1});
      res.status(200).send(books)
    } catch (error) {
      console.log("Error fetching book",error)
     res.status(500).send({message: "Failed to fetch a book"})
    }
}

const getSingleBook = async (req, res) =>{
  try {
      const {id} = req.params;
      const book = await Book.findById(id);
      if(!book){
        res.status(404).send({message: "Book not found"})
      }
      res.status(200).send(book)
    } catch (error) {
      console.log("Error fetching book",error)
     res.status(500).send({message: "Failed to fetch a book"})
    }
}

// update book data
const updateBook = async (req, res) =>{
  try {
    const {id} = req.params;
    const updatedBook = await Book.findByIdAndUpdate(id, req.body,{new: true});
    if(!updatedBook) {
      res.status(404).send({message: "Book not found"})
    }
    res.status(200).send({
      message: "Book updated successfully",
      book : updatedBook
    })
  } catch (error) {
    console.log("Error updating book",error)
     res.status(500).send({message: "Failed to update a book"})
  }
}

//delete a book
const deleteBook = async ( req, res) =>{
  try {
    const {id} = req.params;
    const deletedBook = await Book.findByIdAndDelete(id);
    if(!deletedBook){
      res.status(404).json({message: "Book not deleted"})
    }
    res.status(200).json({
      message: "Book deleted successfully",
      book : deletedBook
    })

  } catch (error) {
    console.log("Error deleting book",error)
     res.status(500).json({message: "Failed to delete a book"})
  }
}
module.exports = {
  postABook,
  getAllBooks,
  getSingleBook,
  updateBook,
  deleteBook
}