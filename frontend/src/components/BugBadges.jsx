const statusClass = {
  Open: "badge-status-open",
  "In Progress": "badge-status-progress",
  Testing: "badge-status-testing",
  Resolved: "badge-status-resolved"
};

const priorityClass = {
  Critical: "badge-priority-critical",
  High: "badge-priority-high",
  Medium: "badge-priority-medium",
  Low: "badge-priority-low"
};

export function StatusBadge({ status }) {
  return (
    <span className={`badge-status ${statusClass[status] || "badge-status-open"}`}>
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  return (
    <span className={`badge-priority ${priorityClass[priority] || "badge-priority-low"}`}>
      {priority}
    </span>
  );
}
