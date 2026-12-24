import StatusBadge from "./StatusBadge";

function formatDate(isoString) {
  if (!isoString) return "—";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function ComplaintList({
  complaints,
  onViewDetails,
  onUpdateStatus,
  onDelete,
  busyId,
}) {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="card empty-state">
        <h3>No complaints found</h3>
        <p>
          Try adjusting your search or filters, or submit a new campus facility
          complaint.
        </p>
      </div>
    );
  }

  return (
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
              <th scope="col">Submitted</th>
              <th scope="col" className="col-actions">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => {
              const isBusy = busyId === complaint._id;
              return (
                <tr key={complaint._id}>
                  <td className="cell-mono">{complaint.rollNumber}</td>
                  <td>
                    <div className="cell-primary">{complaint.studentName}</div>
                    <div className="cell-secondary">{complaint.email}</div>
                  </td>
                  <td>
                    <span className="category-pill">{complaint.category}</span>
                  </td>
                  <td className="cell-location">{complaint.location}</td>
                  <td>
                    <StatusBadge status={complaint.status} />
                  </td>
                  <td className="cell-muted">
                    {formatDate(complaint.createdAt)}
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary"
                        onClick={() => onViewDetails(complaint._id)}
                      >
                        View
                      </button>

                      {complaint.status !== "In Progress" &&
                        complaint.status !== "Resolved" && (
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-blue"
                            disabled={isBusy}
                            onClick={() =>
                              onUpdateStatus(complaint._id, "In Progress")
                            }
                          >
                            In Progress
                          </button>
                        )}

                      {complaint.status !== "Resolved" && (
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-green"
                          disabled={isBusy}
                          onClick={() =>
                            onUpdateStatus(complaint._id, "Resolved")
                          }
                        >
                          Resolve
                        </button>
                      )}

                      <button
                        type="button"
                        className="btn btn-sm btn-danger-ghost"
                        disabled={isBusy}
                        onClick={() => onDelete(complaint)}
                        aria-label={`Delete complaint by ${complaint.studentName}`}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComplaintList;
