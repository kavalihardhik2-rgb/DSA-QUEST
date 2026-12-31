export type NotificationItem = {
  id: number;
  message: string;
  type: 'info' | 'success' | 'error';
};

export function Notifications({ items }: { items: NotificationItem[] }) {
  if (items.length === 0) return null;
  return (
    <>
      {items.map((n) => (
        <div key={n.id} className={`notif ${n.type}`} role="status" aria-live="polite">
          {n.message}
        </div>
      ))}
    </>
  );
}
