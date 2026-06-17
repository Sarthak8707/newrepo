import { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";

export default function ReturnBook() {
  const [bookData, setBookData] = useState({
    studentName: "",
    bookName: "",
    returnDate: "",
  });

  const [issuedBooks, setIssuedBooks] = useState([]);

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setBookData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  useEffect(() => {
    const fetchBooks = async () => {
      if (!bookData.studentName.trim()) {
        setIssuedBooks([]);
        return;
      }

      try {
        const response = await axios.get(
          `http://localhost:3000/books/issued/${bookData.studentName}`
        );
        console.log(response.data);

        setIssuedBooks(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    const timeout = setTimeout(fetchBooks, 500);

    return () => clearTimeout(timeout);
  }, [bookData.studentName]);

  const handleReturn = async () => {
    try {
      setLoading(true);

      const [year, month, day] =
        bookData.returnDate.split("-");

      const formattedDate =
        `${day}${month}${year}`;

      await axios.delete(
        "http://localhost:3000/books/issued",
        {
          data: {
            studentName:
              bookData.studentName,
            bookName:
              bookData.bookName,
            returnDate:
              Number(formattedDate),
          },
        }
      );

      alert("Book returned successfully");

      setBookData({
        studentName: "",
        bookName: "",
        returnDate: "",
      });

      setIssuedBooks([]);
    } catch (error) {
      console.error(error);

      alert("Failed to return book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="return-page">
      <h1 className="return-page-title">
        Return Book
      </h1>

      <div className="return-divider"></div>

      <div className="return-card">
        <div className="return-form-group return-full-width">
          <label className="return-label">
            Student Name
          </label>

          <input
            type="text"
            name="studentName"
            value={bookData.studentName}
            onChange={handleChange}
            className="return-input"
            placeholder="Enter student name"
          />
        </div>

        <div className="return-row">
          <div className="return-form-group">
            <label className="return-label">
              Book
            </label>

            <select
              name="bookName"
              value={bookData.bookName}
              onChange={handleChange}
              className="return-input"
            >
              <option value="">
                Select Book
              </option>

              {issuedBooks.map((book) => (
                <option
                  key={book._id}
                  value={book.bookName}
                >
                  {book.bookName}
                </option>
              ))}
            </select>
          </div>

          <div className="return-form-group">
            <label className="return-label">
              Return Date
            </label>

            <input
              type="date"
              name="returnDate"
              value={bookData.returnDate}
              onChange={handleChange}
              className="return-input"
            />
          </div>
        </div>

        <button
          className="return-btn"
          onClick={handleReturn}
          disabled={loading}
        >
          {loading
            ? "Returning..."
            : "Return"}
        </button>
      </div>
    </div>
  );
}