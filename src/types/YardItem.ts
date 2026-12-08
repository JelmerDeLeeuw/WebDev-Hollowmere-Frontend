import type { ArmoryItem } from "./ArmoryItem";

export type YardItem = {
    id: number;
    armoryId: number;
    armory: ArmoryItem;
    date: string;
    instructorId: number;
    instructor: any;
    title: string;
    subject: string;
    newTrainingLevelId: number;
    newTrainingLevel: any;
}