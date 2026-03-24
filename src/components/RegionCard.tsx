import type { Region } from "../simulation/types";

type Props = {
    region: Region;
    selected: boolean;
    onSelect: (id: string) => void;
};

function RegionCard({ region, selected, onSelect }: Props) {
    return (
        <div
            onClick={() => onSelect(region.id)}
            style={{
                border: selected ? "2px solid #2563eb" : "1px solid #d1d5db",
                borderRadius: 12,
                padding: 16,
                cursor: "pointer",
                background: selected ? "#eff6ff" : "#ffffff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
        >
            <h3 style={{ marginTop: 0 }}>{region.name}</h3>
            <p>Population: {region.population.toFixed(0)}</p>
            <p>Food: {region.food.toFixed(0)}</p>
            <p>Energy: {region.energy.toFixed(0)}</p>
            <p>Stability: {region.stability.toFixed(1)}</p>
        </div>
    );
}

export default RegionCard;