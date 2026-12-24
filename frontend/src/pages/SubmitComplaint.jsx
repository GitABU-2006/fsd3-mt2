import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ComplaintForm from "../components/ComplaintForm";
import { createComplaint } from "../services/complaint.service";

function SubmitComplaint() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdComplaint, setCreatedComplaint] = useState(null);

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    setCreatedComplaint(null);
    try {
      const created = await createComplaint(payload);
      setCreatedComplaint(created);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page page-narrow">
      <div className="page-header">
        <div>
          <h1>Submit Complaint</h1>
          <p className="page-subtitle">
            Report a classroom, laboratory, library, washroom, electricity,
            internet, or other campus facility issue.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/complaints")}
        >
          View All Complaints
        </button>
      </div>

      {createdComplaint && (
        <div className="alert alert-success" role="status">
          <div>
            <strong>Complaint submitted successfully!</strong>
            <p className="alert-text">
              Ticket for <strong>{createdComplaint.category}</strong> at{" "}
              <strong>{createdComplaint.location}</strong> was saved with status{" "}
              <strong>{createdComplaint.status}</strong>.
            </p>
          </div>
          <div className="alert-actions">
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => navigate(`/complaints/${createdComplaint._id}`)}
            >
              View Details
            </button>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => navigate("/complaints")}
            >
              All Complaints
            </button>
          </div>
        </div>
      )}

      <ComplaintForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </section>
  );
}

export default SubmitComplaint;
