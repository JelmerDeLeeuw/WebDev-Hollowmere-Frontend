import { useApi } from "./useApi";

export default function useYard() {
    const { data, fetchData, loading, error } = useApi();

    const fetchYard = () => {
        fetchData("/api/drill/getDrills");
    }
    
    return { drills: data ?? [], loading, error, fetchYard } 
}
