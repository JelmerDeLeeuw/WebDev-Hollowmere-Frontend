import type { ArmoryItem } from "./ArmoryItem";

export type BorrowedItem = {
    id: number;
    memberId: number;
    member: any;
    armoryId: number;
    armory: ArmoryItem;
    start: string;
    end: string
}