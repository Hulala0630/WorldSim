import type { Region, SimulationEvent } from "./types";
import { createRandomEventForRegion } from "./events";

type EventRollResult = {
    regions: Region[];
    newEvents: SimulationEvent[];
};

export const maybeApplyRandomEvents = (
    regions: Region[],
    tick: number,
    randomEventChance: number
): EventRollResult => {
    const nextRegions = [...regions];
    const newEvents: SimulationEvent[] = [];

    if (Math.random() > randomEventChance) {
        return {
            regions: nextRegions,
            newEvents,
        };
    }

    const targetIndex = Math.floor(Math.random() * nextRegions.length);
    const targetRegion = nextRegions[targetIndex];

    const result = createRandomEventForRegion(targetRegion, tick);
    nextRegions[targetIndex] = result.region;
    newEvents.push(result.event);

    return {
        regions: nextRegions,
        newEvents,
    };
};