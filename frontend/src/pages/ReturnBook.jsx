import { useState } from "react";
import axios from "axios";
import "../App.css";

export default function ReturnBook() {
  const [bookData, setBookData] = useState({
    studentName: "",
    bookName: "",
    returnDate: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setBookData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const formatReturnDate = (dateString) => {
    if (!dateString) return null;

    const [year, month, day] = dateString.split("-");

    return Number(`${day}${month}${year}`);
  };

  const handleReturn = async () => {
    try {
      setLoading(true);

      await axios.delete(
        "http://localhost:3000/books/issued",
        {
          data: {
            studentName: bookData.studentName,
            bookName: bookData.bookName,
            returnDate: formatReturnDate(
              bookData.returnDate
            ),
          },
        }
      );

      alert("Book returned successfully");

      setBookData({
        studentName: "",
        bookName: "",
        returnDate: "",
      });
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to return book"
      );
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
              Book Name
            </label>

            <input
              type="text"
              name="bookName"
              value={bookData.bookName}
              onChange={handleChange}
              className="return-input"
              placeholder="Enter book name"
            />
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
          {loading ? "Returning..." : "Return"}
        </button>
      </div>
    </div>
  );
}