import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";
import { getComplaints } from "../services/complaint.service";
import StatusBadge from "../components/StatusBadge";

function formatShortDate(isoString) {
  if (!isoString) return "—";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    const [statsData, complaintsData] = await Promise.all([
      getDashboardStats(),
      getComplaints(),
    ]);
    return { statsData, complaintsData };
  }, []);

  const applyDashboardData = useCallback(({ statsData, complaintsData }) => {
    setStats({
      total: statsData.total ?? 0,
      pending: statsData.pending ?? 0,
      inProgress: statsData.inProgress ?? 0,
      resolved: statsData.resolved ?? 0,
    });
    setRecentComplaints(
      Array.isArray(complaintsData) ? complaintsData.slice(0, 5) : [],
    );
  }, []);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await fetchDashboard();
      applyDashboardData(result);
    } catch (err) {
      setError(
        err.message ||
          "Unable to load dashboard data. Ensure the backend server and MongoDB are running.",
      );
    } finally {
      setLoading(false);
    }
  }, [fetchDashboard, applyDashboardData]);

  useEffect(() => {
    let ignore = false;
    fetchDashboard()
      .then((result) => {
        if (ignore) return;
        applyDashboardData(result);
        setError("");
      })
      .catch((err) => {
        if (ignore) return;
        setError(
          err.message ||
            "Unable to load dashboard data. Ensure the backend server and MongoDB are running.",
        );
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [fetchDashboard, applyDashboardData]);

  const resolvedPercent =
    stats.total > 0 ? Math.round((stats.resolved / stats.total) * 100) : 0;

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Complaint Dashboard</h1>
          <p className="page-subtitle">
            Monitor campus facility issues and track resolution progress in real
            time.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={loadDashboard}
            disabled={loading}
          >
            Refresh
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("/submit")}
          >
            + Submit Complaint
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={loadDashboard}
          >
            Retry
          </button>
        </div>
      )}

      <div className="stats-grid" aria-busy={loading}>
        <article className="card stat-card stat-total">
          <p className="stat-label">Total Complaints</p>
          <p className="stat-value">{loading ? "—" : stats.total}</p>
          <p className="stat-hint">All submitted records</p>
        </article>

        <article className="card stat-card stat-pending">
          <p className="stat-label">Pending</p>
          <p className="stat-value">{loading ? "—" : stats.pending}</p>
          <p className="stat-hint">Awaiting review</p>
        </article>

        <article className="card stat-card stat-progress">
          <p className="stat-label">In Progress</p>
          <p className="stat-value">{loading ? "—" : stats.inProgress}</p>
          <p className="stat-hint">Currently being resolved</p>
        </article>

        <article className="card stat-card stat-resolved">
          <p className="stat-label">Resolved</p>
          <p className="stat-value">{loading ? "—" : stats.resolved}</p>
          <p className="stat-hint">Completed issues</p>
        </article>
      </div>

      <div className="card progress-card">
        <div className="progress-header">
          <div>
            <h2>Resolution Rate</h2>
            <p className="cell-secondary">
              {stats.resolved} of {stats.total} complaints resolved
            </p>
          </div>
          <span className="progress-percent">
            {loading ? "—" : `${resolvedPercent}%`}
          </span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={resolvedPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Complaint resolution rate"
        >
          <div
            className="progress-fill"
            style={{ width: `${loading ? 0 : resolvedPercent}%` }}
          />
        </div>
      </div>

      <div className="section-header">
        <h2>Recent Complaints</h2>
        <button
          type="button"
          className="btn btn-sm btn-secondary"
          onClick={() => navigate("/complaints")}
        >
          View All Complaints →
        </button>
      </div>

      {loading ? (
        <div className="card loading-state">Loading recent complaints...</div>
      ) : recentComplaints.length === 0 ? (
        <div className="card empty-state">
          <h3>No complaints submitted yet</h3>
          <p>
            Submit your first campus facility complaint to see it appear on the
            dashboard.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("/submit")}
          >
            Submit Complaint
          </button>
        </div>
      ) : (
        <div className="card table-card">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Roll No.</th>
                  <th scope="col">Student</th>
                  <th scope="col">Category</th>
                  <th scope="col">Location</th>
                  <th scope="col">Status</th>
                  <th scope="col">Date</th>
                  <th scope="col" className="col-actions">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentComplaints.map((complaint) => (
                  <tr key={complaint._id}>
                    <td className="cell-mono">{complaint.rollNumber}</td>
                    <td className="cell-primary">{complaint.studentName}</td>
                    <td>
                      <span className="category-pill">
                        {complaint.category}
                      </span>
                    </td>
                    <td className="cell-location">{complaint.location}</td>
                    <td>
                      <StatusBadge status={complaint.status} />
                    </td>
                    <td className="cell-muted">
                      {formatShortDate(complaint.createdAt)}
                    </td>
                    <td className="col-actions">
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary"
                        onClick={() =>
                          navigate(`/complaints/${complaint._id}`)
                        }
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

export default Dashboard;
