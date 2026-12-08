import { useApi } from "./useApi";

export default function useQuest() {
    const { data, fetchData, loading, error } = useApi();

    const fetchQuest = () => {
        fetchData("/api/quest/getQuests");
    }

    return { questItems: data ?? [], loading, error, fetchQuest }
}
