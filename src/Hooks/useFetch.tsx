import React from "react";

interface FetchState<T>
{
    data: T | null;
    loading: boolean;
    error: string | null;

}

function useFetch<T>(url: RequestInfo | URL, options?: RequestInit): FetchState<T>
{
    const [data, setData] = React.useState<T | null>(null);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() =>
    {
        const controller = new AbortController();

        async function fetchData()
        {
            try
            {
                setData(null);
                setLoading(true);
                setError(null);

                const response = await fetch(url, {signal: controller.signal, ...options});
                const json = await response.json() as T;

                if(!response.ok)
                    throw new Error(`${response.status}`);
                if(!controller.signal.aborted)
                    setData(json);

            }
            catch(error)
            {
                if(!controller.signal.aborted && error instanceof Error)
                    setError(error.message);

            }
            finally
            {
                if(!controller.signal.aborted)
                    setLoading(false);

            }

        }

        fetchData();

        return () => {controller.abort()};

    }, [url]);

    return {data, loading, error};

}

export default useFetch;
