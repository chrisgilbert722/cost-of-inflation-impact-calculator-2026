import { InflationImpactResult, InflationImpactInput } from '../logic/inflationImpactCalculations';
interface Props { result: InflationImpactResult; inputs: InflationImpactInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const rateLabels = { low: 'Low (2–3%)', moderate: 'Moderate (3–5%)', high: 'High (5–8%)' } as const;
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Initial Cost</td><td style={{ textAlign: 'right' }}>{fmt(inputs.initialCost)}</td></tr>
        <tr><td>Inflation Rate</td><td style={{ textAlign: 'right' }}>{rateLabels[inputs.inflationRateTier]}</td></tr>
        <tr><td>Time Horizon</td><td style={{ textAlign: 'right' }}>{inputs.timeHorizon} years</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Total Increase</td><td style={{ textAlign: 'right' }}>{fmt(result.totalIncreaseLow)} &ndash; {fmt(result.totalIncreaseHigh)}</td></tr>
        <tr><td>Percentage Change</td><td style={{ textAlign: 'right' }}>{result.percentChangeLow}% &ndash; {result.percentChangeHigh}%</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Inflated Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.inflatedCostLow)} &ndash; {fmt(result.inflatedCostHigh)}</td></tr>
        </tbody></table></div>);
}
