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
const toLocal = (date)=>{
  const localDate = new Date(date)
}

export default function StudentsList() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStudents() {
      try {
        const response = await axios.get(
          "http://localhost:3000/students"
        );

        setStudents(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchStudents();
  }, []);

  return (
    <section className="students-page">
      <div className="students-header">
        <h1 className="students-title">
          Student
        </h1>

        <button
          className="add-student-btn"
          onClick={() => navigate("/add-students")}
        >
          Add New Student
        </button>
      </div>

      <div className="students-divider"></div>

      <div className="students-table-wrapper">
        <table className="students-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Email Address</th>
              <th>Mobile Number</th>
              <th>DOB</th>
              <th>About</th>
              <th>Registered On</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan="5"
                  className="table-message"
                >
                  Loading students...
                </td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="table-message"
                >
                  No students found
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student._id}>
                  <td>{student.name}</td>

                  <td>{student.email}</td>

                  <td>{student.phoneNumber}</td>
                  <td>{new Date(student.dob).toLocaleDateString()}</td>
                  <td>{student.about}</td>

                  <td>{new Date(student.createdOn).toLocaleDateString()}</td>
                 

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