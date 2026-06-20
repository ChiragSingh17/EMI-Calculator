function StatCard({ icon, title, value, caption }) {
  return (
    <article className="stat-card">
      <div className="stat-card__icon" aria-hidden="true">
        {icon}
      </div>
      <div className="stat-card__body">
        <p className="stat-card__title">{title}</p>
        <p className="stat-card__value">{value}</p>
        <p className="stat-card__caption">{caption}</p>
      </div>
    </article>
  );
}

export default StatCard;
