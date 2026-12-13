import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue){
    const [storedValue, setStoredValue] = useState(() => {
        try{
            const raw = window.localStorage.getItem(key);
            return raw !== null ? JSON.parse(raw) : initialValue;
        } catch {
            return initialValue;
        }
    });


    useEffect(() => {
        try{
            window.localStorage.setItem(key, JSON.stringify(setStoredValue));
        }catch{
            // just ingore 
        }
    }, [key, storedValue]);


    return [storedValue, setStoredValue];
}