import { InflationImpactResult } from '../logic/inflationImpactCalculations';
interface Props { result: InflationImpactResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Inflated Cost Over Time</h2>
        <div className="hero-number">{fmt(result.inflatedCostLow)} &ndash; {fmt(result.inflatedCostHigh)}</div>
        <div className="hero-label">Estimated future cost after inflation</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.totalIncreaseLow)}</div><div className="stat-label">Increase Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgInflatedCost)}</div><div className="stat-label">Midpoint</div></div>
            <div className="secondary-stat"><div className="stat-value">{result.percentChangeHigh}%</div><div className="stat-label">Change High</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not financial advice.</p>
    </div>);
}
