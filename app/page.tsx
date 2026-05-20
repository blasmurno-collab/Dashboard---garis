export default function Home() {
  return (
    <main className="page-shell">
      <section className="status-panel" aria-labelledby="dashboard-title">
        <p className="eyebrow">Vista temporal</p>
        <h1 id="dashboard-title">Garis Dashboard</h1>
        <p className="summary">
          Estamos preparando el dashboard. Esta version minima confirma que el
          proyecto ya puede compilar y desplegarse en Vercel.
        </p>
        <div className="status-row" aria-label="Estado del proyecto">
          <span className="status-dot" aria-hidden="true" />
          <span>Preparando dashboard</span>
        </div>
      </section>
    </main>
  )
}
