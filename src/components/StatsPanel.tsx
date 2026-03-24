import { getPolicyLabel } from "../simulation/policies";
import type { PolicyType, WorldStats } from "../simulation/types";

type Props = {
    tick: number;
    stats: WorldStats;
    activePolicy: PolicyType;
};

function StatsPanel({ tick, stats, activePolicy }: Props) {
    return (
        <div
            style={{
                border: "1px solid #d1d5db",
                borderRadius: 12,
                padding: 16,
                background: "#ffffff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                marginBottom: 20,
            }}
        >
            <h2 style={{ marginTop: 0 }}>Global Stats</h2>
            <p>Tick: {tick}</p>
            <p>Active Policy: {getPolicyLabel(activePolicy)}</p>
            <p>Total Population: {stats.totalPopulation.toFixed(0)}</p>
            <p>Total Food: {stats.totalFood.toFixed(0)}</p>
            <p>Total Energy: {stats.totalEnergy.toFixed(0)}</p>
            <p>Total Industry: {stats.totalIndustry.toFixed(0)}</p>
            <p>Average Stability: {stats.averageStability.toFixed(1)}</p>
            <p>Average Tech: {stats.averageTech.toFixed(1)}</p>
        </div>
    );
}

export default StatsPanel;