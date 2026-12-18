import { useApi } from "./useApi";

export default function useQuest() {
    const { data, fetchData, sendData, loading, error } = useApi();

    const fetchQuest = () => {
        fetchData("/api/quest/getQuestsByTrainingLevel");
    }

    async function signIn(questId: number) {
        return sendData(`/api/quest/signIn/${questId}`);
    }

    return { questItems: data ?? [], loading, error, fetchQuest, signIn }
}
