import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import type { RegionHistoryPoint } from "../simulation/types";

type Props = {
    regionName: string | null;
    history: RegionHistoryPoint[];
};

function RegionTrendPanel({ regionName, history }: Props) {
    return (
        <div style={panelStyle}>
            <h2 style={{ marginTop: 0 }}>Region Trend</h2>
            <p style={{ marginTop: 0, color: "#4b5563" }}>
                {regionName
                    ? `Historical trend for ${regionName}.`
                    : "Select a region to view its trend."}
            </p>

            <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                    <LineChart data={history}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="tick" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="population" name="Population" dot={false} />
                        <Line type="monotone" dataKey="food" name="Food" dot={false} />
                        <Line type="monotone" dataKey="energy" name="Energy" dot={false} />
                        <Line type="monotone" dataKey="stability" name="Stability" dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

const panelStyle: React.CSSProperties = {
    border: "1px solid #d1d5db",
    borderRadius: 12,
    padding: 16,
    background: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
};

export default RegionTrendPanel;