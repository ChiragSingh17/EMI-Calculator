import { useEffect, useMemo, useState } from "react";
import StatCard from "./components/StatCard";
import PieChart from "./components/PieChart";
import "./App.css";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const iconEMI = (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 6H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M4 12H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M4 18H12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
const iconInterest = (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 18L18 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M14 6H18V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M6 18H10V14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
const iconTotal = (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 7H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M9 12H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M10 17H14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

function App() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTenure, setLoanTenure] = useState("");

  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const storedTheme = localStorage.getItem("digitalHeroesTheme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(storedTheme ?? (prefersDark ? "dark" : "light"));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("digitalHeroesTheme", theme);
  }, [theme]);

  const principal = useMemo(() => Number(loanAmount) || 0, [loanAmount]);
  const interestValue = useMemo(() => Number(totalInterest) || 0, [totalInterest]);

  const handleThemeToggle = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  const handleReset = () => {
    setLoanAmount("");
    setInterestRate("");
    setLoanTenure("");
    setEmi(null);
    setTotalInterest(null);
    setTotalPayment(null);
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    const amount = Number(loanAmount);
    const rate = Number(interestRate);
    const tenure = Number(loanTenure);

    if (!amount || !rate || !tenure) {
      setError("Please fill all fields with valid values.");
      return;
    }

    if (amount <= 0 || rate <= 0 || tenure <= 0) {
      setError("Amount, rate, and tenure must be greater than zero.");
      return;
    }

    setLoading(true);
    setEmi(null);
    setTotalInterest(null);
    setTotalPayment(null);

    window.setTimeout(() => {
      const monthlyRate = rate / 12 / 100;
      const months = tenure * 12;
      const emiValue =
        (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
      const payment = emiValue * months;
      const interestTotal = payment - amount;

      setEmi(Number(emiValue.toFixed(2)));
      setTotalInterest(Number(interestTotal.toFixed(2)));
      setTotalPayment(Number(payment.toFixed(2)));
      setLoading(false);
    }, 650);
  };

  const stats = [
    {
      title: "Monthly EMI",
      value: emi !== null ? currencyFormatter.format(emi) : "—",
      caption: "Your monthly repayment amount",
      icon: iconEMI,
    },
    {
      title: "Total Interest",
      value: totalInterest !== null ? currencyFormatter.format(totalInterest) : "—",
      caption: "Interest paid over the loan",
      icon: iconInterest,
    },
    {
      title: "Total Payment",
      value: totalPayment !== null ? currencyFormatter.format(totalPayment) : "—",
      caption: "Total amount you repay",
      icon: iconTotal,
    },
  ];

  return (
    <main className="app-shell">
      <div className="app-shell__backdrop" aria-hidden="true" />
      <div className="app-container">
        <header className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">Modern EMI Planner</p>
            <h1>EMI calculator built like a premium fintech product</h1>
            <p className="hero-text">
              Estimate your repayments, interest, and total payment with elegant
              glassmorphism styling, intelligent feedback, and a clear visual
              breakdown.
            </p>
          </div>

          <button
            className="theme-toggle"
            type="button"
            onClick={handleThemeToggle}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <span className="theme-toggle__icon" aria-hidden="true">
              {theme === "light" ? "🌙" : "☀️"}
            </span>
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </header>

        <section className="grid-panel">
          <aside className="info-panel">
            <div className="glass-card highlight-card">
              <div className="highlight-copy">
                <p className="card-label">Financial snapshot</p>
                <h2>Plan your EMI with confidence</h2>
              </div>
              <div className="contact-list" aria-label="Developer contact details">
                <div className="contact-chip">
                  <span>Full Name</span>
                  <strong>Chirag Singh</strong>
                </div>
                <div className="contact-chip">
                  <span>Email</span>
                  <strong>chiraggautam1711@gmail.com</strong>
                </div>
              </div>
              <a
                className="hero-button"
                href="https://digitalheroesco.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Built for Digital Heroes
              </a>
            </div>
          </aside>

          <section className="glass-card form-panel" aria-labelledby="calculator-heading">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Calculator</p>
                <h2 id="calculator-heading">EMI inputs</h2>
              </div>
              <p className="panel-note">Interactive, responsive, and ready for mobile.</p>
            </div>

            <form className="calculator-form" onSubmit={handleSubmit} noValidate>
              <label className="input-group" htmlFor="loanAmount">
                <span>Loan amount</span>
                <div className="input-frame">
                  <span className="input-icon" aria-hidden="true">₹</span>
                  <input
                    id="loanAmount"
                    name="loanAmount"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="100"
                    value={loanAmount}
                    onChange={(event) => setLoanAmount(event.target.value)}
                    placeholder="Enter amount in INR"
                    aria-invalid={!!error && !loanAmount}
                  />
                </div>
              </label>

              <label className="input-group" htmlFor="interestRate">
                <span>Annual interest rate</span>
                <div className="input-frame">
                  <span className="input-icon" aria-hidden="true">%</span>
                  <input
                    id="interestRate"
                    name="interestRate"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    value={interestRate}
                    onChange={(event) => setInterestRate(event.target.value)}
                    placeholder="e.g. 8.5"
                    aria-invalid={!!error && !interestRate}
                  />
                </div>
              </label>

              <label className="input-group" htmlFor="loanTenure">
                <span>Loan tenure</span>
                <div className="input-frame">
                  <span className="input-icon" aria-hidden="true">⏳</span>
                  <input
                    id="loanTenure"
                    name="loanTenure"
                    type="number"
                    inputMode="numeric"
                    min="0"
                    step="1"
                    value={loanTenure}
                    onChange={(event) => setLoanTenure(event.target.value)}
                    placeholder="Years"
                    aria-invalid={!!error && !loanTenure}
                  />
                </div>
              </label>

              <div className="form-actions">
                <button className="primary-button" type="submit" disabled={loading}>
                  {loading ? "Calculating..." : "Calculate EMI"}
                </button>
                <button className="secondary-button" type="button" onClick={handleReset}>
                  Reset
                </button>
              </div>

              {error && <p className="validation-message" role="alert">{error}</p>}
            </form>
          </section>
        </section>

        <section className="results-panel">
          <div className="stats-grid" aria-live="polite">
            {stats.map((stat) => (
              <StatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                caption={stat.caption}
                icon={stat.icon}
              />
            ))}
          </div>

          <div className="glass-card summary-panel">
            <div className="summary-header">
              <div>
                <p className="eyebrow">Loan breakdown</p>
                <h2>Payment summary</h2>
              </div>
              <p className="summary-note">Visualize how principal and interest stack up over time.</p>
            </div>

            {loading ? (
              <div className="loader-card" aria-live="polite">
                <div className="loader-ring" aria-hidden="true" />
                <p>Crunching numbers...</p>
              </div>
            ) : emi !== null ? (
              <PieChart principal={principal} interest={interestValue} />
            ) : (
              <div className="empty-state">
                <p>Enter values and tap calculate to see your amortization breakdown.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
