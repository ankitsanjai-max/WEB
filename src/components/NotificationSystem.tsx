import { useStore } from "../store/useStore";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";

export function NotificationSystem() {
  const { notifications, removeNotification } = useStore();

  const icons = {
    success: <CheckCircle size={18} style={{ color: "var(--success)", flexShrink: 0 }} />,
    error: <AlertCircle size={18} style={{ color: "var(--danger)", flexShrink: 0 }} />,
    info: <Info size={18} style={{ color: "var(--info)", flexShrink: 0 }} />,
    warning: <AlertTriangle size={18} style={{ color: "var(--warning)", flexShrink: 0 }} />,
  };

  return (
    <div className="notification-container">
      {notifications.map((notif) => (
        <div key={notif.id} className={`notification-toast ${notif.type}`}>
          <span className="notif-icon">{icons[notif.type]}</span>
          <span className="notif-message">{notif.message}</span>
          <button onClick={() => removeNotification(notif.id)}
            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", marginLeft: "auto", padding: 2, flexShrink: 0 }}>
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
