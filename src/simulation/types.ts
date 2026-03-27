export type PolicyType =
    | "none"
    | "agriculture_subsidy"
    | "energy_investment"
    | "industrial_priority"
    | "stability_first";

export type Region = {
    id: string;
    name: string;
    population: number;
    food: number;
    energy: number;
    industry: number;
    stability: number;
    tech: number;
    activePolicy: PolicyType;
};

export type SimulationEventType =
    | "harvest_boom"
    | "drought"
    | "energy_crisis"
    | "tech_breakthrough"
    | "social_unrest"
    | "industrial_expansion";

export type SimulationEvent = {
    id: string;
    tick: number;
    regionId: string;
    regionName: string;
    type: SimulationEventType;
    title: string;
    description: string;
};

export type WorldStats = {
    totalPopulation: number;
    totalFood: number;
    totalEnergy: number;
    totalIndustry: number;
    averageStability: number;
    averageTech: number;
};

export type HistoryPoint = {
    tick: number;
    totalPopulation: number;
    totalFood: number;
    totalEnergy: number;
    totalIndustry: number;
    averageStability: number;
    averageTech: number;
};

export type RegionHistoryPoint = {
    tick: number;
    regionId: string;
    regionName: string;
    population: number;
    food: number;
    energy: number;
    industry: number;
    stability: number;
    tech: number;
};

export type World = {
    regions: Region[];
    tick: number;
    eventLog: SimulationEvent[];
    history: HistoryPoint[];
    regionHistory: RegionHistoryPoint[];
};

export type SimulationConfig = {
    populationGrowthRate: number;
    foodConsumptionPerPerson: number;
    foodProductionRate: number;
    energyProductionRate: number;
    energyConsumptionRate: number;
    industryGrowthRate: number;
    techGrowthRate: number;
    randomEventChance: number;
};

export type PolicyModifiers = {
    foodProductionMultiplier: number;
    energyProductionBonus: number;
    industryGrowthMultiplier: number;
    stabilityBonus: number;
    techGrowthMultiplier: number;
};