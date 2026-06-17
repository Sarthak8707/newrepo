import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  
  email: String,
  password: String,
  role: String,
  phoneNumber: Number,

});

export const User = mongoose.model("User", UserSchema);

const BookSchema = new mongoose.Schema({

    name: String,
    author: String,
    ISBN: Number,
    price: Number,
    quantity: Number,

})

const StudentSchema = new mongoose.Schema({
  
  name: String,
  email: String,
  about : String,
  phoneNumber: Number,
  dob:{
    type: Date
  },
  createdOn:{
    type:Date
   // default: Date.now
  },

});

const IssuedBookSchema = new mongoose.Schema({

  studentName: String,
  ISBN:Number,
  bookName: String,
  issueDate: {
    type:Date
  },
  returned: Boolean,
  returnDate: {
    type:Date
  }
})


export const Book = mongoose.model("Book", BookSchema);
export const Student = mongoose.model("Student", StudentSchema);
export const Issuedbook = mongoose.model("IssuedBook", IssuedBookSchema);