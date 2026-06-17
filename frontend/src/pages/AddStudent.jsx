import { useState } from "react";
import axios from "axios";

export default function AddStudent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    dob:"",
    about: "",
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData((prev) => ({
      ...prev, [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit() {
    try {
      setLoading(true);

      await axios.post(
        "http://localhost:3000/students",
        {
          name: formData.name,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          dob:formData.dob,
          about: formData.about,
        }
      );

      alert("Student added successfully");

      setFormData({
        name: "",
        email: "",
        phoneNumber: "",
        about: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to add student");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="add-student-page">
      <h1 className="add-student-title">
        Add Student
      </h1>

      <div className="add-student-divider"></div>

      <div className="add-student-card">
        <div className="student-field-full">
          <label className="student-label">
            Student Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            
            className="student-input"
          />
        </div>

        <div className="student-grid">
          <div>
            <label className="student-label">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              
              className="student-input"
            />
          </div>

          <div>
            <label className="student-label">
              Mobile Number
            </label>

            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              
              className="student-input"
            />
          </div>


          <div>
            <label className="student-dob">
              Date Of Birth 
            </label>

            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              
              className="student-input"
            />
          </div>
          

        </div>

        <div className="student-about-section">
          <label className="student-label">
            About Me
          </label>

          <textarea
            name="about"
            value={formData.about}
            onChange={handleChange}
            placeholder="Write about yourself"
            className="student-textarea"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="student-submit-btn"
        >
          {loading ? "Saving..." : "Submit"}
        </button>
      </div>
    </section>
  );
}