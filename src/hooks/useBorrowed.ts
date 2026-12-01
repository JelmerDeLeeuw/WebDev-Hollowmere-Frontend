import { useMemo } from "react";
import { useApi } from "./useApi";
import useAuth from "./useAuth";


export default function useBorrowed() {
    const { loading, error, data, fetchData } = useApi();

    const borrowedItems = useMemo(() => data ?? [], [data]);

    const fetchBorrowedItem = (memberId: number) => { 
        fetchData(`/api/users/${memberId}/borrowedItems`)
    }

    return { loading, error, fetchBorrowedItem, borrowedItems}
}