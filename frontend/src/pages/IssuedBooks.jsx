import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="action-icon"
    >
      <path
        d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="2.5"
        fill="currentColor"
      />
    </svg>
  );
}

export default function IssuedBooks() {
  const navigate = useNavigate();

  const [issuedBooks, setIssuedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchIssuedBooks() {
      try {
        const response = await axios.get(
          "http://localhost:3000/books/issued"
        );

        setIssuedBooks(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchIssuedBooks();
  }, []);

  return (
    <section className="issue-page">
      <div className="issue-header">
        <h1 className="issue-title">
          Issue
        </h1>

        <button
          className="issue-book-btn"
          onClick={() => navigate("/issue-new-book")}
        >
          Issue Book
        </button>
      </div>

      <div className="issue-divider"></div>

      <div className="issue-table-wrapper">
        <table className="issue-table">
          <thead>
            <tr>
              <th>Book Name</th>
              <th>Student Name</th>
              <th>ISBN Number</th>
              <th>Issue Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan="4"
                  className="table-message"
                >
                  Loading...
                </td>
              </tr>
            ) : issuedBooks.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="table-message"
                >
                  No records found
                </td>
              </tr>
            ) : (
              issuedBooks.map((item) => (
                <tr key={item._id}>
                  <td>{item.bookName}</td>
                  <td>{item.studentName}</td>
                  <td>{item.ISBN || "-"} </td>
                  <td>{new Date(item.issueDate).toLocaleDateString()}</td>
                  

                  <td>
                    <button className="view-btn">
                      <EyeIcon />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}