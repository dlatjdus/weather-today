import { useState, useEffect } from 'react';

const useFetch = <T>(fetcher: () => Promise<T>) => {
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        let mounted = true;

        const fetchData = async (): Promise<void> => {
            setIsLoading(true);
            try {
                // api 함수로 res의 data 받음
                const result = await fetcher(); 
                if (mounted) setData(result);
            } catch {
                if (mounted) setError('데이터 가져오기 에러 발생');
            } finally {
                if (mounted) setIsLoading(false);
            }
        }

        fetchData();
        return () => {
            mounted = false;
        }
    }, [fetcher]);

    return {
        data,
        error,
        isLoading
    }
}

export default useFetch;