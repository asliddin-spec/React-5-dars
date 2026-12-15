export default function StatCard({ icon: Icon, value, label, change, color }) {
  return (
    <div className="card stat">
      <div><i className={color}><Icon size={22} /></i><em>{change}</em></div>
      <b>{value}</b><small>{label}</small>
    </div>
  );
}