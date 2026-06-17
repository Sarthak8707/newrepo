import { useState } from "react";
import axios from "axios";

export default function IssueNewBook() {
  const [formData, setFormData] = useState({
    studentName: "",
    ISBN:"",
    issueDate: "",
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit() {
    try {
      setLoading(true);

      // Convert YYYY-MM-DD -> DDMMYYYY number
      

      await axios.post(
        "http://localhost:3000/books/issued",
        {
          studentName: formData.studentName,
          ISBN:formData.ISBN,
          issuedDate : formData.issueDate,
        }
      );

      alert("Book issued successfully");

      setFormData({
        studentName: "",
        ISBN:"",
        issueDate: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to issue book");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="issue-form-page">
      <h1 className="issue-form-title">
        Issue Book
      </h1>

      <div className="issue-divider"></div>

      <div className="issue-form-card">
        <div className="student-field-full">
          <label className="student-label">
            Student Name
          </label>

          <input
            type="text"
            name="studentName" value={formData.studentName} onChange={handleChange}
            className="student-input"
          />
        </div>

        <div className="student-grid">
          <div>
            <label className="student-label">
              ISBN Number
            </label>

            <input
              type="number"
              name="ISBN"
              value={formData.ISBN}
              onChange={handleChange}
              className="student-input"
            />
          </div>
          <div>
            <label className="student-label">
              Issue Date
            </label>

            <input
              type="date"
              name="issueDate"
              value={formData.issueDate}
              onChange={handleChange}
              className="student-input"
            />
          </div>
        </div>

        <button
          className="student-submit-btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Issuing..." : "Issue"}
        </button>
      </div>
    </section>
  );
}