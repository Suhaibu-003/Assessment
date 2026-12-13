import { Bug } from "lucide-react";

function EmptyState({ title, description, icon: Icon = Bug, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon"><Icon /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

export default EmptyState;
