import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import {
  COMPLAINT_STATUSES,
  deleteComplaint,
  getComplaintById,
  updateComplaint,
} from "../services/complaint.service";

function formatDateTime(isoString) {
  if (!isoString) return "—";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ComplaintDetails() {
  const { id: complaintId } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("Pending");
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const loadComplaint = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getComplaintById(complaintId);
      setComplaint(data);
      setSelectedStatus(data.status || "Pending");
    } catch (err) {
      setError(err.message || "Failed to load complaint details.");
    } finally {
      setLoading(false);
    }
  }, [complaintId]);

  useEffect(() => {
    let ignore = false;
    getComplaintById(complaintId)
      .then((data) => {
        if (ignore) return;
        setComplaint(data);
        setSelectedStatus(data.status || "Pending");
        setError("");
      })
      .catch((err) => {
        if (ignore) return;
        setError(err.message || "Failed to load complaint details.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [complaintId]);

  const handleStatusUpdate = async (nextStatus) => {
    if (!complaint || nextStatus === complaint.status) return;
    setIsUpdating(true);
    setError("");
    setFeedback("");
    try {
      const updated = await updateComplaint(complaint._id, {
        status: nextStatus,
      });
      setComplaint(updated);
      setSelectedStatus(updated.status);
      setFeedback(`Status updated to "${updated.status}".`);
    } catch (err) {
      setError(err.message || "Could not update complaint status.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!complaint) return;
    setIsDeleting(true);
    setError("");
    try {
      await deleteComplaint(complaint._id);
      navigate("/complaints");
    } catch (err) {
      setError(err.message || "Could not delete complaint.");
      setIsDeleting(false);
      setConfirmingDelete(false);
    }
  };

  return (
    <section className="page page-narrow">
      <div className="page-header">
        <div>
          <button
            type="button"
            className="btn-link"
            onClick={() => navigate("/complaints")}
          >
            ← Back to All Complaints
          </button>
          <h1>Complaint Details</h1>
          <p className="page-subtitle">
            Review the submitted record and update its resolution status.
          </p>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={loadComplaint}
          >
            Retry
          </button>
        </div>
      )}

      {feedback && (
        <div className="alert alert-success" role="status">
          <span>{feedback}</span>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => setFeedback("")}
          >
            Dismiss
          </button>
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading complaint details...</div>
      ) : !complaint ? (
        <div className="card empty-state">
          <h3>Complaint not found</h3>
          <p>This complaint may have been deleted or the link is invalid.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("/complaints")}
          >
            Return to All Complaints
          </button>
        </div>
      ) : (
        <div className="details-layout">
          <div className="card details-card">
            <div className="details-top">
              <div>
                <span className="category-pill">{complaint.category}</span>
                <h2 className="details-title">{complaint.location}</h2>
                <p className="cell-mono details-id">ID: {complaint._id}</p>
              </div>
              <StatusBadge status={complaint.status} />
            </div>

            <dl className="details-grid">
              <div>
                <dt>Student Name</dt>
                <dd>{complaint.studentName}</dd>
              </div>
              <div>
                <dt>Roll Number</dt>
                <dd className="cell-mono">{complaint.rollNumber}</dd>
              </div>
              <div>
                <dt>Email Address</dt>
                <dd>{complaint.email}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{complaint.category}</dd>
              </div>
              <div>
                <dt>Submitted On</dt>
                <dd>{formatDateTime(complaint.createdAt)}</dd>
              </div>
              <div>
                <dt>Last Updated</dt>
                <dd>{formatDateTime(complaint.updatedAt)}</dd>
              </div>
            </dl>

            <div className="details-description">
              <h3>Description</h3>
              <p>{complaint.description}</p>
            </div>
          </div>

          <div className="card status-panel">
            <h2>Update Complaint Status</h2>
            <p className="cell-secondary">
              Move this complaint through Pending, In Progress, or Resolved.
            </p>

            <div className="status-controls">
              <div className="form-field">
                <label htmlFor="status-select">Status</label>
                <select
                  id="status-select"
                  value={selectedStatus}
                  onChange={(event) => setSelectedStatus(event.target.value)}
                  disabled={isUpdating}
                >
                  {COMPLAINT_STATUSES.map((statusOption) => (
                    <option key={statusOption} value={statusOption}>
                      {statusOption}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                disabled={isUpdating || selectedStatus === complaint.status}
                onClick={() => handleStatusUpdate(selectedStatus)}
              >
                {isUpdating ? "Updating..." : "Save Status"}
              </button>
            </div>

            <div className="quick-status-buttons">
              <button
                type="button"
                className="btn btn-sm btn-outline-blue"
                disabled={isUpdating || complaint.status === "In Progress"}
                onClick={() => handleStatusUpdate("In Progress")}
              >
                Mark In Progress
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-green"
                disabled={isUpdating || complaint.status === "Resolved"}
                onClick={() => handleStatusUpdate("Resolved")}
              >
                Mark Resolved
              </button>
            </div>

            <hr className="divider" />

            {confirmingDelete ? (
              <div className="alert alert-warning" role="alertdialog" aria-labelledby="detail-delete-title">
                <div>
                  <strong id="detail-delete-title">Delete this complaint?</strong>
                  <p className="alert-text">This action cannot be undone.</p>
                </div>
                <div className="alert-actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    disabled={isDeleting}
                    onClick={handleDelete}
                  >
                    {isDeleting ? "Deleting..." : "Confirm Delete"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    disabled={isDeleting}
                    onClick={() => setConfirmingDelete(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="danger-row">
                <span className="cell-secondary">
                  Remove this record permanently from MongoDB.
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-danger-ghost"
                  onClick={() => setConfirmingDelete(true)}
                >
                  Delete Complaint
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default ComplaintDetails;
