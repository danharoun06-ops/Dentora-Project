"use client";

// بيجيب بيانات من الباك إند ويرجّع: { data, loading, error, reload }
// الاستخدام: const { data, loading, error, reload } = useApi(() => getUsers(q), [q]);
import { useEffect, useState } from "react";

export function useApi(fetcher, deps = []) {
    const [state, setState] = useState({ data: null, loading: true, error: null });
    const [tick, setTick] = useState(0);

    useEffect(() => {
        let cancelled = false; // نتجاهل الرد القديم لو الطلب اتبدّل
        setState((s) => ({ ...s, loading: true, error: null }));
        fetcher()
            .then((data) => !cancelled && setState({ data, loading: false, error: null }))
            .catch((error) => !cancelled && setState({ data: null, loading: false, error }));
        return () => {
            cancelled = true;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [...deps, tick]);

    return { ...state, reload: () => setTick((t) => t + 1) };
}