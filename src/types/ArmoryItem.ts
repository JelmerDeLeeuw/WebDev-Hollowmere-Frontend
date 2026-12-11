import type { TrainingLevel } from "./TrainingLevel";

export type ArmoryItem = {
    id: number;
    name: string;
    trainingLevelId: number;
    trainingLevel: TrainingLevel;
    armourTypeId: number;
    armorType: any;
    condition: string;
    isRetired: boolean;
    isLoaned: boolean;
    isDrill: boolean;
}