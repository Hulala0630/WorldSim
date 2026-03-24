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
import type { HistoryPoint } from "../simulation/types";

type Props = {
    history: HistoryPoint[];
};

function TrendChartPanel({ history }: Props) {
    return (
        <div style={panelStyle}>
            <h2 style={{ marginTop: 0 }}>Trend Overview</h2>
            <div style={{ width: "100%", height: 320 }}>
                <ResponsiveContainer>
                    <LineChart data={history}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="tick" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="totalPopulation" name="Population" dot={false} />
                        <Line type="monotone" dataKey="totalFood" name="Food" dot={false} />
                        <Line type="monotone" dataKey="totalEnergy" name="Energy" dot={false} />
                        <Line type="monotone" dataKey="averageStability" name="Avg Stability" dot={false} />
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

export default TrendChartPanel;