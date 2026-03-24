import type { SimulationEvent } from "../simulation/types";

type Props = {
    events: SimulationEvent[];
};

function EventLogPanel({ events }: Props) {
    return (
        <div style={panelStyle}>
            <h2 style={{ marginTop: 0 }}>Event Log</h2>

            {events.length === 0 ? (
                <p style={{ marginBottom: 0 }}>暂无事件，世界当前较为平稳。</p>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {events.map((event) => (
                        <div
                            key={event.id}
                            style={{
                                border: "1px solid #e5e7eb",
                                borderRadius: 10,
                                padding: 12,
                                background: "#f9fafb",
                            }}
                        >
                            <div style={{ fontWeight: 600 }}>
                                T{event.tick} · {event.regionName} · {event.title}
                            </div>
                            <div style={{ fontSize: 14, color: "#4b5563", marginTop: 4 }}>
                                {event.description}
                            </div>
                        </div>
                    ))}
                </div>
            )}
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

export default EventLogPanel;