import type { Region } from "../simulation/types";
import RegionCard from "./RegionCard";

type Props = {
    regions: Region[];
    selectedRegionId: string | null;
    onSelectRegion: (id: string) => void;
};

function WorldGrid({ regions, selectedRegionId, onSelectRegion }: Props) {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
            }}
        >
            {regions.map((region) => (
                <RegionCard
                    key={region.id}
                    region={region}
                    selected={region.id === selectedRegionId}
                    onSelect={onSelectRegion}
                />
            ))}
        </div>
    );
}

export default WorldGrid;