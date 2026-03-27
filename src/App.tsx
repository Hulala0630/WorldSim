import { useEffect, useMemo, useState } from "react";
import ControlPanel from "./components/ControlPanel";
import EventLogPanel from "./components/EventLogPanel";
import PolicyPanel from "./components/PolicyPanel";
import RegionDetail from "./components/RegionDetail";
import RegionTrendPanel from "./components/RegionTrendPanel";
import StatsPanel from "./components/StatsPanel";
import TrendChartPanel from "./components/TrendChartPanel";
import WorldGrid from "./components/WorldGrid";
import { calculateWorldStats, stepWorld } from "./simulation/engine";
import { createInitialWorld } from "./simulation/initialWorld";
import type { PolicyType, SimulationConfig } from "./simulation/types";

const config: SimulationConfig = {
  populationGrowthRate: 0.02,
  foodConsumptionPerPerson: 0.45,
  foodProductionRate: 1,
  energyProductionRate: 90,
  energyConsumptionRate: 0.18,
  industryGrowthRate: 0.025,
  techGrowthRate: 0.6,
  randomEventChance: 0.4,
};

function App() {
  const [world, setWorld] = useState(createInitialWorld());
  const [isRunning, setIsRunning] = useState(false);
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>("1");

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setWorld((prev) => stepWorld(prev, config));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning]);

  const stats = useMemo(() => calculateWorldStats(world), [world]);

  const selectedRegion =
    world.regions.find((region) => region.id === selectedRegionId) ?? null;

  const selectedRegionHistory = useMemo(() => {
    if (!selectedRegionId) return [];
    return world.regionHistory.filter(
      (point) => point.regionId === selectedRegionId
    );
  }, [world.regionHistory, selectedRegionId]);

  const handleStep = () => {
    setWorld((prev) => stepWorld(prev, config));
  };

  const handleReset = () => {
    setIsRunning(false);
    setWorld(createInitialWorld());
    setSelectedRegionId("1");
  };

  const handleChangePolicy = (policy: PolicyType) => {
    if (!selectedRegionId) return;

    setWorld((prev) => ({
      ...prev,
      regions: prev.regions.map((region) =>
        region.id === selectedRegionId
          ? { ...region, activePolicy: policy }
          : region
      ),
    }));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        color: "#111827",
        padding: 24,
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <h1 style={{ marginTop: 0 }}>🌍 WorldSim v0.1</h1>
        <p>区域系统仿真沙盘，现已支持按地区配置政策与区域趋势分析。</p>

        <ControlPanel
          isRunning={isRunning}
          onStart={() => setIsRunning(true)}
          onPause={() => setIsRunning(false)}
          onStep={handleStep}
          onReset={handleReset}
        />

        <StatsPanel tick={world.tick} stats={stats} />

        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 20 }}>
          <TrendChartPanel history={world.history} />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: 20,
            alignItems: "start",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <WorldGrid
              regions={world.regions}
              selectedRegionId={selectedRegionId}
              onSelectRegion={setSelectedRegionId}
            />
            <EventLogPanel events={world.eventLog} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <RegionDetail region={selectedRegion} />
            <RegionTrendPanel
              regionName={selectedRegion?.name ?? null}
              history={selectedRegionHistory}
            />
            <PolicyPanel
              activePolicy={selectedRegion?.activePolicy ?? "none"}
              regionName={selectedRegion?.name ?? null}
              onChangePolicy={handleChangePolicy}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;