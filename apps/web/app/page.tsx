const metrics = [
  { label: "Tracked tokens", value: "—", note: "Awaiting first scan" },
  { label: "Qualified signals", value: "—", note: "Scoring not calibrated" },
  { label: "Paper positions", value: "0", note: "Simulation only" },
  { label: "Scanner status", value: "OFFLINE", note: "Worker not connected" }
];

export default function Home() {
  return <main className="shell">
    <header className="top">
      <div className="brand">M<span>I</span>NT<span>.</span></div>
      <div className="status"><i className="dot" /> PAPER MODE · LIVE EXECUTION DISABLED</div>
    </header>
    <section className="hero">
      <div className="eyebrow">SOLANA INTELLIGENCE TERMINAL / V0.1</div>
      <h1>See the signal.<br/><span style={{color:"var(--green)"}}>Understand the risk.</span></h1>
      <p>Continuous token discovery and evidence-based risk analysis for the Solana ecosystem. MINT is initializing its data infrastructure. No live trades are placed.</p>
    </section>
    <section className="grid" aria-label="Platform metrics">
      {metrics.map((m) => <article className="panel" key={m.label}>
        <div className="metric-label">{m.label}</div><div className="metric">{m.value}</div><div className="sub">{m.note}</div>
      </article>)}
    </section>
    <section className="section">
      <div className="section-head"><h2>Token intelligence feed</h2><span className="tag">AWAITING DATA PROVIDER</span></div>
      <div className="panel empty"><strong>No tokens ingested yet</strong>The scanner will populate this feed after its Solana data provider is configured and the worker is running.</div>
    </section>
    <section className="section">
      <div className="section-head"><h2>Risk framework</h2><span className="tag">EXPERIMENTAL WEIGHTS</span></div>
      <div className="grid">
        {[["Developer wallet history","25%"],["Liquidity quality","25%"],["Holder distribution","20%"],["Volume authenticity","20%"]].map(([name,weight])=><article className="panel" key={name}><div className="metric-label">{name}</div><div className="metric">{weight}</div><div className="sub">Provisional weighting</div></article>)}
      </div>
    </section>
    <footer className="footer"><span>MINT / MEMECOIN INTELLIGENCE & NETWORK TRADING</span><span>V0.1 · PAPER ONLY · NOT FINANCIAL ADVICE</span></footer>
  </main>;
}
