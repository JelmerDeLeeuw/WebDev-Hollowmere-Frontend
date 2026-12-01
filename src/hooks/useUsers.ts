import { useApi } from "./useApi";
import useAuth from "./useAuth";

export default function useUsers() {
    type LoginData = {
        username: string;
        password: string;
    };

    const { loading, error, data, fetchData, sendData } = useApi();
    const { getUserId } = useAuth();

    const fetchUser = () => {
        let id = getUserId();
        if (id != null) {
            fetchData(`/api/users/${id}`);
        }
    }

    async function login (inputData: LoginData) {
        return sendData("/api/users/login", inputData);
    }

    return { login, error, loading, fetchUser, data}  
}