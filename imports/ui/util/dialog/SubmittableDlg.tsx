import React, { useRef, useState, useEffect, useImperativeHandle } from "react";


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

/**
 * A dialog with a nice promise API for opening and submitting.
 * @param param0 
 * @returns 
 */
export function SumbittableDlg<T>({ myRef, children }: { myRef: React.MutableRefObject<SubmittableDlgApi<T> | null>, children: React.JSX.Element[] }) {
  let [isOpen, setIsOpen] = useState(false);
  let resolveRef: React.MutableRefObject<typeof submit | null> = useRef(null);

  let dlgRef: React.MutableRefObject<HTMLDialogElement | null> = useRef(null);


  function submit(result: T | null) {
    resolveRef.current!(result);
    resolveRef.current = null;
    setIsOpen(false);
  }

  async function open(): Promise<T | null> {
    setIsOpen(true);
    return new Promise(resolve => {
      resolveRef.current = resolve;
    });
  }

  useEffect(() => {
    if (isOpen) {
      dlgRef.current!.showModal();
    } else {
      dlgRef.current?.close();
    }
  }, [isOpen]);

  useImperativeHandle(myRef, () => ({
    open,
    submit
  }));

  return isOpen ? <dialog ref={dlgRef} onClose={() => submit(null)}>
    {children}
  </dialog> : null;

}