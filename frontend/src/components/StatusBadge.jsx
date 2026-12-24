const STATUS_CLASS_MAP = {
  Pending: "badge badge-pending",
  "In Progress": "badge badge-in-progress",
  Resolved: "badge badge-resolved",
};

function StatusBadge({ status }) {
  const className = STATUS_CLASS_MAP[status] || "badge";
  return <span className={className}>{status || "Unknown"}</span>;
}

export default StatusBadge;
