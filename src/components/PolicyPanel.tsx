import { getPolicyDescription, getPolicyLabel } from "../simulation/policies";
import type { PolicyType } from "../simulation/types";

type Props = {
    activePolicy: PolicyType;
    regionName: string | null;
    onChangePolicy: (policy: PolicyType) => void;
};

const policies: PolicyType[] = [
    "none",
    "agriculture_subsidy",
    "energy_investment",
    "industrial_priority",
    "stability_first",
];

function PolicyPanel({ activePolicy, regionName ,onChangePolicy }: Props) {
    return (
        <div style={panelStyle}>
            <h2 style={{ marginTop: 0 }}>Region Policy</h2>
            <p style={{ marginTop: 0, color: "#4b5563" }}>
                {regionName ? `Policy for ${regionName}` : "Choose a strategic policy to influence world evolution."}
            </p>

            <div style={{ display: "grid", gap: 10 }}>
                {policies.map((policy) => {
                    const selected = policy === activePolicy;

                    return (
                        <button
                            key={policy}
                            onClick={() => onChangePolicy(policy)}
                            style={{
                                textAlign: "left",
                                padding: 12,
                                borderRadius: 10,
                                border: selected ? "2px solid #2563eb" : "1px solid #d1d5db",
                                background: selected ? "#eff6ff" : "#ffffff",
                            }}
                        >
                            <div style={{ fontWeight: 600 }}>{getPolicyLabel(policy)}</div>
                            <div style={{ fontSize: 14, color: "#4b5563", marginTop: 4 }}>
                                {getPolicyDescription(policy)}
                            </div>
                        </button>
                    );
                })}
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

export default PolicyPanel;