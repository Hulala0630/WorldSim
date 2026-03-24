import type { Region } from "../simulation/types";

type Props = {
    region: Region | null;
};

function RegionDetail({ region }: Props) {
    if (!region) {
        return (
            <div style={panelStyle}>
                <h2>Region Detail</h2>
                <p>请选择一个区域查看详细信息。</p>
            </div>
        );
    }

    return (
        <div style={panelStyle}>
            <h2>{region.name}</h2>
            <p>Population: {region.population.toFixed(0)}</p>
            <p>Food: {region.food.toFixed(0)}</p>
            <p>Energy: {region.energy.toFixed(0)}</p>
            <p>Industry: {region.industry.toFixed(0)}</p>
            <p>Stability: {region.stability.toFixed(1)}</p>
            <p>Tech: {region.tech.toFixed(1)}</p>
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

export default RegionDetail;