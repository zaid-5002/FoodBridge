import { PackageX } from 'lucide-react';

export default function EmptyState({ icon: Icon = PackageX, title, message, action }) {
  return (
    <div className="empty">
      <div className="ic"><Icon size={32} /></div>
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </div>
  );
}
