import { useEffect, useRef, useState } from "react";

export interface ValueType<T> {
  /**
   * The value returned by the async function, if it has resolved successfully.
   */
  value?: T;
  /**
   * True if the async function is still pending.
   */
  pending?: boolean;
  /**
   * The error returned by the async function, if it has rejected.
   */
  error?: any;
}

/**
 * Gets the value from an async function, causing a re-render when the async function resolves.
 * The async function is called initially and whenever the key changes.
 * 
 * Key must be comparable with ===, so that the hook can determine when it has changed.
 * 
 * @param key If the key changes, the async function will be called again.
 * @param provider The async function to be called.
 * @returns An object containing the value or error from the async function.
 */
export function usePromise<KeyType, T>(key: KeyType, provider: () => Promise<T>): ValueType<T> {
  let [value, setValue] = useState({ pending: true } as ValueType<T>);
  let keyRef = useRef<KeyType | undefined>(undefined);

  keyRef.current = key;
  useEffect(() => {
    setValue({ pending: true } as ValueType<T>);
    const update = (newValue: ValueType<T>) => {
      if (keyRef.current === key) {
        setValue(newValue);
      }
    };

    provider().then(v => update({ value: v }), err => update({ error: err }));

  }, [key]);

  return value;
}