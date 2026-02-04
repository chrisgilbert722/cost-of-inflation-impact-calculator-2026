import { InflationImpactInput } from '../logic/inflationImpactCalculations';
interface Props { inputs: InflationImpactInput; setInputs: (v: InflationImpactInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: field === 'inflationRateTier' ? value : Number(value) });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Initial Cost ($)</label><input type="number" min="100" max="1000000" step="100" value={inputs.initialCost} onChange={e => u('initialCost', e.target.value)} /></div>
            <div className="input-group"><label>Inflation Rate Range</label><select value={inputs.inflationRateTier} onChange={e => u('inflationRateTier', e.target.value)}><option value="low">Low (2–3%)</option><option value="moderate">Moderate (3–5%)</option><option value="high">High (5–8%)</option></select></div>
            <div className="input-group"><label>Time Horizon (years)</label><input type="number" min="1" max="50" step="1" value={inputs.timeHorizon} onChange={e => u('timeHorizon', e.target.value)} /></div>
        </div></div>);
}
