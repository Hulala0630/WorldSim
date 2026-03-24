import type { PolicyModifiers, Region, SimulationConfig } from "./types";

export const updateRegion = (
    region: Region,
    config: SimulationConfig,
    modifiers: PolicyModifiers
): Region => {
    let population = region.population;
    let food = region.food;
    let energy = region.energy;
    let industry = region.industry;
    let stability = region.stability;
    let tech = region.tech;

    const foodProduced =
        (80 + tech * 0.3 + stability * 0.5) *
        config.foodProductionRate *
        modifiers.foodProductionMultiplier;

    const energyProduced =
        config.energyProductionRate + tech * 0.2 + modifiers.energyProductionBonus;

    const foodNeeded = population * config.foodConsumptionPerPerson;
    const energyNeeded = industry * config.energyConsumptionRate;

    food += foodProduced;
    energy += energyProduced;

    food -= foodNeeded;
    energy -= energyNeeded;

    if (food < 0) {
        population += food;
        stability -= 6;
        food = 0;
    } else {
        population += population * config.populationGrowthRate * (stability / 100);
    }

    if (energy < 0) {
        industry *= 0.96;
        stability -= 3;
        energy = 0;
    } else {
        industry *= 1 + config.industryGrowthRate * (stability / 100) * modifiers.industryGrowthMultiplier;
    }

    tech +=
        config.techGrowthRate *
        (industry / 500) *
        modifiers.techGrowthMultiplier;

    if (stability < 50) {
        population *= 0.985;
        industry *= 0.985;
    }

    if (food > 1200) stability += 0.5;
    if (energy > 900) stability += 0.3;
    if (food < 150) stability -= 1.2;
    if (energy < 120) stability -= 1.0;

    stability += modifiers.stabilityBonus;

    return {
        ...region,
        population: Math.max(0, population),
        food: Math.max(0, food),
        energy: Math.max(0, energy),
        industry: Math.max(0, industry),
        stability: Math.max(0, Math.min(100, stability)),
        tech: Math.max(0, Math.min(100, tech)),
    };
};