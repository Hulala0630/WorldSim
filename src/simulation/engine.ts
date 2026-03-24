import type {
    HistoryPoint,
    SimulationConfig,
    World,
    WorldStats,
} from "./types";
import { maybeApplyRandomEvents } from "./eventHelpers";
import { getPolicyModifiers } from "./policies";
import { updateRegion } from "./rules";

export const calculateWorldStats = (world: World): WorldStats => {
    const totalPopulation = world.regions.reduce((sum, r) => sum + r.population, 0);
    const totalFood = world.regions.reduce((sum, r) => sum + r.food, 0);
    const totalEnergy = world.regions.reduce((sum, r) => sum + r.energy, 0);
    const totalIndustry = world.regions.reduce((sum, r) => sum + r.industry, 0);
    const averageStability =
        world.regions.reduce((sum, r) => sum + r.stability, 0) / world.regions.length;
    const averageTech =
        world.regions.reduce((sum, r) => sum + r.tech, 0) / world.regions.length;

    return {
        totalPopulation,
        totalFood,
        totalEnergy,
        totalIndustry,
        averageStability,
        averageTech,
    };
};

const createHistoryPoint = (tick: number, stats: WorldStats): HistoryPoint => {
    return {
        tick,
        totalPopulation: stats.totalPopulation,
        totalFood: stats.totalFood,
        totalEnergy: stats.totalEnergy,
        totalIndustry: stats.totalIndustry,
        averageStability: stats.averageStability,
        averageTech: stats.averageTech,
    };
};

export const stepWorld = (
    world: World,
    config: SimulationConfig
): World => {
    const nextTick = world.tick + 1;
    const modifiers = getPolicyModifiers(world.activePolicy);

    const updatedRegions = world.regions.map((region) =>
        updateRegion(region, config, modifiers)
    );

    const eventResult = maybeApplyRandomEvents(
        updatedRegions,
        nextTick,
        config.randomEventChance
    );

    const nextWorldBase: World = {
        tick: nextTick,
        regions: eventResult.regions,
        eventLog: [...eventResult.newEvents, ...world.eventLog].slice(0, 12),
        history: world.history,
        activePolicy: world.activePolicy,
    };

    const stats = calculateWorldStats(nextWorldBase);
    const nextHistoryPoint = createHistoryPoint(nextTick, stats);

    return {
        ...nextWorldBase,
        history: [...world.history, nextHistoryPoint].slice(-30),
    };
};