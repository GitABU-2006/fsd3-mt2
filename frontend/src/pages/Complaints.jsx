import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ComplaintList from "../components/ComplaintList";
import {
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
  deleteComplaint,
  getComplaints,
  updateComplaint,
} from "../services/complaint.service";

function Complaints() {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [rollNumber, setRollNumber] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);

  const loadComplaints = useCallback(async (filters) => {
    setLoading(true);
    setError("");
    try {
      const data = await getComplaints(filters);
      setComplaints(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.message ||
          "Failed to load complaints. Ensure the backend server is running.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadComplaints({ rollNumber, category, status });
    }, 200);
    return () => clearTimeout(timer);
  }, [rollNumber, category, status, loadComplaints]);

  const handleClearFilters = () => {
    setRollNumber("");
    setCategory("");
    setStatus("");
    setFeedback("");
  };

  const handleUpdateStatus = async (id, nextStatus) => {
    setBusyId(id);
    setError("");
    setFeedback("");
    try {
      const updated = await updateComplaint(id, { status: nextStatus });
      setComplaints((prev) => {
        const mapped = prev.map((item) => (item._id === id ? updated : item));
        if (status && updated.status !== status) {
          return mapped.filter((item) => item._id !== id);
        }
        return mapped;
      });
      setFeedback(`Complaint status updated to "${nextStatus}".`);
    } catch (err) {
      setError(err.message || "Failed to update complaint status.");
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    const targetId = pendingDelete._id;
    setBusyId(targetId);
    setError("");
    setFeedback("");
    try {
      await deleteComplaint(targetId);
      setComplaints((prev) => prev.filter((item) => item._id !== targetId));
      setFeedback(
        `Deleted complaint from ${pendingDelete.studentName} (${pendingDelete.rollNumber}).`,
      );
      setPendingDelete(null);
    } catch (err) {
      setError(err.message || "Failed to delete complaint.");
    } finally {
      setBusyId(null);
    }
  };

  const hasActiveFilters = Boolean(rollNumber.trim() || category || status);

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>All Complaints</h1>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, update
            progress, or delete resolved records.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => navigate("/submit")}
        >
          + Submit Complaint
        </button>
      </div>

      <div className="card filter-card" role="search">
        <div className="filter-grid">
          <div className="form-field">
            <label htmlFor="filter-roll">Search by Roll Number</label>
            <input
              id="filter-roll"
              type="search"
              placeholder="e.g. 23CS104"
              value={rollNumber}
              onChange={(event) => setRollNumber(event.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="filter-category">Category</label>
            <select
              id="filter-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">All Categories</option>
              {COMPLAINT_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="filter-status">Status</label>
            <select
              id="filter-status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="">All Statuses</option>
              {COMPLAINT_STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClearFilters}
              disabled={!hasActiveFilters}
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      <div className="results-bar">
        <p className="results-count">
          {loading
            ? "Loading complaints..."
            : `Showing ${complaints.length} ${complaints.length === 1 ? "complaint" : "complaints"}`}
        </p>
      </div>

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

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => loadComplaints({ rollNumber, category, status })}
          >
            Retry
          </button>
        </div>
      )}

      {pendingDelete && (
        <div className="alert alert-warning" role="alertdialog" aria-labelledby="confirm-delete-title">
          <div>
            <strong id="confirm-delete-title">Confirm deletion</strong>
            <p className="alert-text">
              Are you sure you want to permanently delete the{" "}
              <strong>{pendingDelete.category}</strong> complaint by{" "}
              <strong>{pendingDelete.studentName}</strong> (
              {pendingDelete.rollNumber})?
            </p>
          </div>
          <div className="alert-actions">
            <button
              type="button"
              className="btn btn-sm btn-danger"
              disabled={busyId === pendingDelete._id}
              onClick={handleConfirmDelete}
            >
              {busyId === pendingDelete._id ? "Deleting..." : "Confirm Delete"}
            </button>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              disabled={busyId === pendingDelete._id}
              onClick={() => setPendingDelete(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Fetching complaints from server...</div>
      ) : (
        <ComplaintList
          complaints={complaints}
          onViewDetails={(id) => navigate(`/complaints/${id}`)}
          onUpdateStatus={handleUpdateStatus}
          onDelete={(complaint) => setPendingDelete(complaint)}
          busyId={busyId}
        />
      )}
    </section>
  );
}

export default Complaints;
