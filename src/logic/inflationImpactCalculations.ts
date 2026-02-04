export interface InflationImpactInput {
    initialCost: number;
    inflationRateTier: 'low' | 'moderate' | 'high';
    timeHorizon: number;
}

export interface InflationImpactResult {
    inflatedCostLow: number;
    inflatedCostHigh: number;
    totalIncreaseLow: number;
    totalIncreaseHigh: number;
    percentChangeLow: number;
    percentChangeHigh: number;
    avgInflatedCost: number;
}

export function calculateInflationImpact(input: InflationImpactInput): InflationImpactResult {
    const inflationRates = {
        low: { low: 0.02, high: 0.03 },
        moderate: { low: 0.03, high: 0.05 },
        high: { low: 0.05, high: 0.08 },
    } as const;

    const rates = inflationRates[input.inflationRateTier];

    const inflatedCostLow = Math.round(input.initialCost * Math.pow(1 + rates.low, input.timeHorizon));
    const inflatedCostHigh = Math.round(input.initialCost * Math.pow(1 + rates.high, input.timeHorizon));

    const totalIncreaseLow = inflatedCostLow - input.initialCost;
    const totalIncreaseHigh = inflatedCostHigh - input.initialCost;

    const percentChangeLow = input.initialCost > 0 ? Math.round((totalIncreaseLow / input.initialCost) * 1000) / 10 : 0;
    const percentChangeHigh = input.initialCost > 0 ? Math.round((totalIncreaseHigh / input.initialCost) * 1000) / 10 : 0;

    const avgInflatedCost = Math.round((inflatedCostLow + inflatedCostHigh) / 2);

    return { inflatedCostLow, inflatedCostHigh, totalIncreaseLow, totalIncreaseHigh, percentChangeLow, percentChangeHigh, avgInflatedCost };
}
