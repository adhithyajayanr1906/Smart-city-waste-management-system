/**
 * StatCard.jsx
 * Small reusable card used on the Admin Dashboard for a single statistic.
 */
function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

export default StatCard;
