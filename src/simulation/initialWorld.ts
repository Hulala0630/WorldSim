import { calculateWorldStats } from "./engine";
import type { World } from "./types";

export const createInitialWorld = (): World => {
    const world: World = {
        tick: 0,
        eventLog: [],
        history: [],
        activePolicy: "none",
        regions: [
            {
                id: "1",
                name: "Northland",
                population: 1000,
                food: 1800,
                energy: 1000,
                industry: 420,
                stability: 82,
                tech: 52,
            },
            {
                id: "2",
                name: "Eastport",
                population: 820,
                food: 1400,
                energy: 1520,
                industry: 520,
                stability: 74,
                tech: 61,
            },
            {
                id: "3",
                name: "South Basin",
                population: 1150,
                food: 2200,
                energy: 840,
                industry: 360,
                stability: 68,
                tech: 45,
            },
            {
                id: "4",
                name: "Central Hub",
                population: 920,
                food: 1300,
                energy: 1360,
                industry: 610,
                stability: 79,
                tech: 70,
            },
        ],
    };

    const initialStats = calculateWorldStats(world);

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
    };
};