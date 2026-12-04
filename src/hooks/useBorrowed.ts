import { useMemo } from "react";
import { useApi } from "./useApi";

export default function useBorrowed() {
    const { loading, error, data, fetchData, sendData } = useApi();

    const borrowedItems = useMemo(() => data ?? [], [data]);

    const fetchBorrowedItem = (memberId: number) => { 
        fetchData(`/api/users/${memberId}/borrowedItems`)
    }

    async function returnBorrowedItem(armoryId: number) {
        return sendData(`/api/users/returnBorrowedItem/${armoryId}`)
    } 

    return { loading, error, fetchBorrowedItem, returnBorrowedItem, borrowedItems}
}