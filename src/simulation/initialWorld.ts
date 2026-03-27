import { calculateWorldStats } from "./engine";
import type { RegionHistoryPoint, World } from "./types";

export const createInitialWorld = (): World => {
    const world: World = {
        tick: 0,
        eventLog: [],
        history: [],
        regionHistory: [],
        regions: [
            {
                id: "1",
                name: "Northland",
                population: 1000,
                food: 900,
                energy: 500,
                industry: 420,
                stability: 82,
                tech: 52,
                activePolicy: "none",
            },
            {
                id: "2",
                name: "Eastport",
                population: 820,
                food: 700,
                energy: 760,
                industry: 520,
                stability: 74,
                tech: 61,
                activePolicy: "none",
            },
            {
                id: "3",
                name: "South Basin",
                population: 1150,
                food: 1100,
                energy: 420,
                industry: 360,
                stability: 68,
                tech: 45,
                activePolicy: "none",
            },
            {
                id: "4",
                name: "Central Hub",
                population: 920,
                food: 650,
                energy: 680,
                industry: 610,
                stability: 79,
                tech: 70,
                activePolicy: "none",
            },
        ],
    };

    const initialStats = calculateWorldStats(world);

    const initialRegionHistory: RegionHistoryPoint[] = world.regions.map((region) => ({
        tick: 0,
        regionId: region.id,
        regionName: region.name,
        population: region.population,
        food: region.food,
        energy: region.energy,
        industry: region.industry,
        stability: region.stability,
        tech: region.tech,
    }));

    return {
        ...world,
        history: [
            {
                tick: 0,
                totalPopulation: initialStats.totalPopulation,
                totalFood: initialStats.totalFood,
                totalEnergy: initialStats.totalEnergy,
                totalIndustry: initialStats.totalIndustry,
                averageStability: initialStats.averageStability,
                averageTech: initialStats.averageTech,
            },
        ],
        regionHistory: initialRegionHistory,
    };
};