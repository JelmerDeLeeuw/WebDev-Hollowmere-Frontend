import { useApi } from "./useApi";
import type { YardItem } from '../types/YardItem';

export default function useYard() {
    const { data, fetchData, loading, error, sendData } = useApi();

    const fetchYard = () => {
        fetchData("/api/drill/getDrillsByTrainingLevel");
    }

    async function signIn(item: YardItem) {
        return sendData("/api/drill/signIn", { drillItemId: item.id });
    }

    return { drills: data ?? [], loading, error, fetchYard, signIn }
}
