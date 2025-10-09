import React, { useState } from "react";
import { useAlert } from "../Alert/Alert";
import "./forms.css";

const ApplyForm = ({ jobId, onClose }) => {
  const { showAlert, AlertComponent } = useAlert();

  const [formData, setFormData] = useState({
    resumeUrl: "",
    coverLetter: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        showAlert("You must be logged in to apply.", "error");
        setSubmitting(false);
        return;
      }

      const res = await fetch(`${import.meta.env.VITE_API_URL}/applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          jobId,
          coverLetter: formData.coverLetter,
          resumeUrl: formData.resumeUrl,
        }),
      });

      const result = await res.json();

      if (res.ok && result.ok) {
        showAlert("Application submitted successfully!", "success");
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        showAlert(result.message || "Error submitting application", "error");
      }
    } catch (err) {
      console.error(err);
      showAlert("Something went wrong. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-modal-overlay">
      <AlertComponent />
      <div className="form-modal-box">
        <h2>Apply for this Job</h2>
        <form className="form-modal-form" onSubmit={handleSubmit}>
          <div className="form-input-group">
            <label className="form-label">Resume Link</label>
            <input
              className="form-input"
              type="url"
              name="resumeUrl"
              placeholder="Paste your resume link (Google Drive, etc.)"
              value={formData.resumeUrl}
              required
              onChange={handleChange}
            />
          </div>

          <div className="form-input-group">
            <label className="form-label">Cover Letter</label>
            <textarea
              className="form-input form-textarea"
              name="coverLetter"
              placeholder="Write a short cover letter..."
              value={formData.coverLetter}
              rows="4"
              required
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="form-btn form-btn-primary"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>
            <button
              type="button"
              className="form-btn form-btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplyForm;