import { useState, useRef } from "react";
import useAuth from './useAuth.ts';



export function useApi() {
    const { jwt } = useAuth();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const abortController = useRef<AbortController | null>(null);

    async function fetchData(fetchUrl: string) {
        abortController.current?.abort();
        abortController.current = new AbortController();
        setData(null);
        setLoading(true);
        setError(null)

        try {
            const response = await fetch(fetchUrl, {
                signal: abortController.signal,
                headers: {
                    Authorization: `Bearer ${jwt}`
                }
            });
            const json = await response.json();
            console.log(json);
            setData(json);
        } catch(e: any) {
            setError(e);
        } finally {
            setLoading(false);
        }
    }

    async function sendData(postUrl: string, data: object = {} ) {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(postUrl, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${jwt}` 
                },
                body: JSON.stringify(data),
            });
            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            return response.json();
        } catch(e: any) {
            setError(e);
            return null;
        } finally {
            setLoading(false);
        }
    }

    return { data, loading, error, fetchData, sendData}
}
