import { useState } from "react";
import { COMPLAINT_CATEGORIES } from "../services/complaint.service";

const INITIAL_FORM = {
  studentName: "",
  rollNumber: "",
  email: "",
  category: "",
  location: "",
  description: "",
};

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

function ComplaintForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  const validate = (values) => {
    const nextErrors = {};
    if (!values.studentName.trim()) {
      nextErrors.studentName = "Student name is required.";
    }
    if (!values.rollNumber.trim()) {
      nextErrors.rollNumber = "Roll number is required.";
    }
    if (!values.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.category) {
      nextErrors.category = "Please select a complaint category.";
    }
    if (!values.location.trim()) {
      nextErrors.location = "Location is required.";
    }
    if (!values.description.trim()) {
      nextErrors.description = "Description is required.";
    } else if (values.description.trim().length < 10) {
      nextErrors.description =
        "Please provide at least 10 characters describing the issue.";
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (submitError) {
      setSubmitError("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitError("");
    try {
      await onSubmit({
        studentName: formData.studentName.trim(),
        rollNumber: formData.rollNumber.trim(),
        email: formData.email.trim(),
        category: formData.category,
        location: formData.location.trim(),
        description: formData.description.trim(),
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      setSubmitError(error.message || "Could not submit complaint.");
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitError("");
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <div className="alert alert-error" role="alert">
          {submitError}
        </div>
      )}

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="studentName">
            Student Name <span className="required">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Ayesha Khan"
            value={formData.studentName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={
              errors.studentName ? "studentName-error" : undefined
            }
          />
          {errors.studentName && (
            <span id="studentName-error" className="field-error" role="alert">
              {errors.studentName}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="rollNumber">
            Roll Number <span className="required">*</span>
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="e.g. 23CS104"
            value={formData.rollNumber}
            onChange={handleChange}
            aria-invalid={Boolean(errors.rollNumber)}
            aria-describedby={
              errors.rollNumber ? "rollNumber-error" : undefined
            }
          />
          {errors.rollNumber && (
            <span id="rollNumber-error" className="field-error" role="alert">
              {errors.rollNumber}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">
            Email Address <span className="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="e.g. student@college.edu"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <span id="email-error" className="field-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="category">
            Category <span className="required">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? "category-error" : undefined}
          >
            <option value="">Select a category</option>
            {COMPLAINT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <span id="category-error" className="field-error" role="alert">
              {errors.category}
            </span>
          )}
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="location">
            Location <span className="required">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g. Block B, Room 204 / Main Library 2nd Floor"
            value={formData.location}
            onChange={handleChange}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "location-error" : undefined}
          />
          {errors.location && (
            <span id="location-error" className="field-error" role="alert">
              {errors.location}
            </span>
          )}
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="description">
            Complaint Description <span className="required">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            placeholder="Describe the facility issue clearly so the maintenance team can act quickly."
            value={formData.description}
            onChange={handleChange}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "description-error" : undefined
            }
          />
          {errors.description && (
            <span id="description-error" className="field-error" role="alert">
              {errors.description}
            </span>
          )}
        </div>
      </div>

      <p className="form-note">
        Every new complaint is automatically recorded with initial status{" "}
        <strong>Pending</strong>.
      </p>

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Complaint"}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleReset}
          disabled={isSubmitting}
        >
          Reset
        </button>
      </div>
    </form>
  );
}

export default ComplaintForm;
