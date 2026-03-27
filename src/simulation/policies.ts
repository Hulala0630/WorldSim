import type { PolicyModifiers, PolicyType } from "./types";

export const getPolicyLabel = (policy: PolicyType): string => {
    switch (policy) {
        case "none":
            return "No Active Policy";
        case "agriculture_subsidy":
            return "Agriculture Subsidy";
        case "energy_investment":
            return "Energy Investment";
        case "industrial_priority":
            return "Industrial Priority";
        case "stability_first":
            return "Stability First";
    }
};

export const getPolicyDescription = (policy: PolicyType): string => {
    switch (policy) {
        case "none":
            return "The region runs without strategic intervention.";
        case "agriculture_subsidy":
            return "Boosts food output and slightly improves social stability.";
        case "energy_investment":
            return "Improves energy production and supports industrial continuity.";
        case "industrial_priority":
            return "Accelerates industrial growth, but may increase systemic pressure.";
        case "stability_first":
            return "Improves social stability, but slows industrial and tech expansion.";
    }
};

export const getPolicyModifiers = (policy: PolicyType): PolicyModifiers => {
    switch (policy) {
        case "none":
            return {
                foodProductionMultiplier: 1,
                energyProductionBonus: 0,
                industryGrowthMultiplier: 1,
                stabilityBonus: 0,
                techGrowthMultiplier: 1,
            };

        case "agriculture_subsidy":
            return {
                foodProductionMultiplier: 1.2,
                energyProductionBonus: 0,
                industryGrowthMultiplier: 0.98,
                stabilityBonus: 1,
                techGrowthMultiplier: 1,
            };

        case "energy_investment":
            return {
                foodProductionMultiplier: 1,
                energyProductionBonus: 30,
                industryGrowthMultiplier: 1.03,
                stabilityBonus: 0.5,
                techGrowthMultiplier: 1,
            };

        case "industrial_priority":
            return {
                foodProductionMultiplier: 0.97,
                energyProductionBonus: 10,
                industryGrowthMultiplier: 1.2,
                stabilityBonus: -1.2,
                techGrowthMultiplier: 1.08,
            };

        case "stability_first":
            return {
                foodProductionMultiplier: 1.03,
                energyProductionBonus: 0,
                industryGrowthMultiplier: 0.92,
                stabilityBonus: 2,
                techGrowthMultiplier: 0.95,
            };
    }
};