import type { TrainingLevel } from "./TrainingLevel";

export type QuestItem = {
    id: number;
    memberId: number;
    member: any;
    villageName: string;
    areaDescription: string;
    creatureId: number;
    creature: any;
    durationDays: number;
    date: string;
    size: number;
    trainingLevelId: number;
    trainingLevel: TrainingLevel;
    placesLeft: number;
}