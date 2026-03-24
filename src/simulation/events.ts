import type {
    Region,
    SimulationEvent,
    SimulationEventType,
} from "./types";

type EventApplicationResult = {
    region: Region;
    event: SimulationEvent;
};

const eventTitles: Record<SimulationEventType, string> = {
    harvest_boom: "Harvest Boom",
    drought: "Drought",
    energy_crisis: "Energy Crisis",
    tech_breakthrough: "Tech Breakthrough",
    social_unrest: "Social Unrest",
    industrial_expansion: "Industrial Expansion",
};

const randomEventTypes: SimulationEventType[] = [
    "harvest_boom",
    "drought",
    "energy_crisis",
    "tech_breakthrough",
    "social_unrest",
    "industrial_expansion",
];

const clamp = (value: number, min: number, max: number): number =>
    Math.max(min, Math.min(max, value));

export const createRandomEventForRegion = (
    region: Region,
    tick: number
): EventApplicationResult => {
    const type =
        randomEventTypes[Math.floor(Math.random() * randomEventTypes.length)];

    let updatedRegion: Region = { ...region };
    let description = "";

    switch (type) {
        case "harvest_boom":
            updatedRegion.food += 220;
            updatedRegion.stability = clamp(updatedRegion.stability + 2, 0, 100);
            description = `${region.name} experienced an exceptional harvest. Food reserves increased significantly.`;
            break;

        case "drought":
            updatedRegion.food = Math.max(0, updatedRegion.food - 260);
            updatedRegion.stability = clamp(updatedRegion.stability - 3, 0, 100);
            description = `${region.name} was hit by drought. Food production and reserves declined.`;
            break;

        case "energy_crisis":
            updatedRegion.energy = Math.max(0, updatedRegion.energy - 240);
            updatedRegion.industry = Math.max(0, updatedRegion.industry * 0.95);
            updatedRegion.stability = clamp(updatedRegion.stability - 2, 0, 100);
            description = `${region.name} suffered an energy crisis. Industrial efficiency dropped.`;
            break;

        case "tech_breakthrough":
            updatedRegion.tech = clamp(updatedRegion.tech + 6, 0, 100);
            updatedRegion.industry = Math.max(0, updatedRegion.industry * 1.04);
            description = `${region.name} achieved a technological breakthrough. Innovation improved industrial potential.`;
            break;

        case "social_unrest":
            updatedRegion.stability = clamp(updatedRegion.stability - 8, 0, 100);
            updatedRegion.industry = Math.max(0, updatedRegion.industry * 0.94);
            description = `${region.name} faced social unrest. Stability and productivity were affected.`;
            break;

        case "industrial_expansion":
            updatedRegion.industry = Math.max(0, updatedRegion.industry * 1.08);
            updatedRegion.energy = Math.max(0, updatedRegion.energy - 80);
            description = `${region.name} expanded industrial capacity. Output increased but energy demand rose.`;
            break;
    }

    const event: SimulationEvent = {
        id: `${tick}-${region.id}-${type}-${Math.random().toString(36).slice(2, 8)}`,
        tick,
        regionId: region.id,
        regionName: region.name,
        type,
        title: eventTitles[type],
        description,
    };

    return {
        region: updatedRegion,
        event,
    };
};