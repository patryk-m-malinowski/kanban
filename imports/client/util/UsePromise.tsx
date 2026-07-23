import { useEffect, useState } from "react";

export interface ValueType<T> {
  /**
   * The value returned by the async function, if it has resolved successfully.
   */
  value?: T;
  /**
   * The error returned by the async function, if it has rejected.
   */
  error?: any;
}

/**
 * Gets the value from an async function, causing a re-render when the async function resolves.
 * @param key 
 * @param provider 
 * @returns 
 */
export function usePromise<KeyType, T>(key: KeyType, provider: () => Promise<T>): ValueType<T> {
  let [value, setValue] = useState({} as ValueType<T>);

  useEffect(() => {
    setValue({} as ValueType<T>);
    provider().then(v => setValue({ value: v }), err => setValue({ error: err }));
  }, [key]);
  return value;
}