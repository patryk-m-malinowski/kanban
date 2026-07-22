import React, { useRef, useImperativeHandle } from "react";
import { Window, WindowApi } from "./Window";


export type SubmittableDlgApi<T> = {
  /**
   * Opens the dialog and returns a promise that resolves when submitted or cancelled.
   */
  open(): Promise<T | null>;
  /**
   * Submits the dialog with the given result.
   * @param result 
   */
  submit(result: T | null): void;
}

interface Props<T> {
  myRef: React.MutableRefObject<SubmittableDlgApi<T> | null>;
  children: React.ReactNode;
  title: string;
}

/**
 * A dialog with a nice promise API for opening and submitting.
 * @param param0 
 * @returns 
 */
export function SumbittableDlg<T>({ myRef, children, title }: Props<T>) {
  let resolveRef: React.MutableRefObject<typeof submit | null> = useRef(null);
  let dlgRef: React.MutableRefObject<WindowApi | null> = useRef(null);

  function submit(result: T | null) {
    if (!resolveRef.current) return;
    resolveRef.current!(result);
    resolveRef.current = null;
    dlgRef.current!.close();
  }

  async function open(): Promise<T | null> {
    dlgRef.current!.open();
    return new Promise(resolve => {
      resolveRef.current = resolve;
    });
  }

  useImperativeHandle(myRef, () => ({
    open,
    submit
  }));

  return <Window title={title} myRef={dlgRef} onClose={() => submit(null)}>
    {children}
  </Window>;

}