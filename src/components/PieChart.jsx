const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

function PieChart({ principal, interest }) {
  const total = principal + interest;
  const principalShare = total ? principal / total : 0;
  const interestShare = total ? interest / total : 0;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const principalLength = circumference * principalShare;
  const interestLength = circumference * interestShare;
  const interestOffset = circumference * principalShare;

  return (
    <section className="pie-card" aria-label="Loan amortization breakdown">
      <div className="pie-card__graphic" role="img" aria-label={`Principal ${currencyFormatter.format(principal)} and interest ${currencyFormatter.format(interest)}`}>
        <svg viewBox="0 0 220 220" className="pie-chart-svg" aria-hidden="true">
          <circle
            className="pie-track"
            cx="110"
            cy="110"
            r={radius}
            strokeWidth="24"
            fill="none"
          />
          <circle
            className="pie-principal"
            cx="110"
            cy="110"
            r={radius}
            strokeWidth="24"
            fill="none"
            strokeDasharray={`${principalLength} ${circumference}`}
            strokeDashoffset="0"
            transform="rotate(-90 110 110)"
          />
          <circle
            className="pie-interest"
            cx="110"
            cy="110"
            r={radius}
            strokeWidth="24"
            fill="none"
            strokeDasharray={`${interestLength} ${circumference}`}
            strokeDashoffset={interestOffset}
            transform="rotate(-90 110 110)"
          />
        </svg>
        <div className="pie-card__center">
          <p>Breakdown</p>
          <strong>{Math.round((interestShare || 0) * 100)}% Interest</strong>
        </div>
      </div>

      <div className="pie-card__legend">
        <div className="legend-row">
          <span className="legend-dot legend-dot--principal" aria-hidden="true" />
          <div>
            <p>Principal</p>
            <strong>{currencyFormatter.format(principal)}</strong>
          </div>
        </div>
        <div className="legend-row">
          <span className="legend-dot legend-dot--interest" aria-hidden="true" />
          <div>
            <p>Total interest</p>
            <strong>{currencyFormatter.format(interest)}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PieChart;
