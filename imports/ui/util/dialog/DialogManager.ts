import React from 'react';

export class DialogManager<T> {
  private dlgRef: React.MutableRefObject<HTMLDialogElement>;
  private resolve: ((value: any) => void) | null;

  constructor(dlgRef: React.MutableRefObject<HTMLDialogElement>) {
    this.dlgRef = dlgRef;
    this.resolve = null;
  }

  async open(): Promise<T> {
    this.dlgRef.current.showModal();
    return new Promise(resolve => {
      this.resolve = resolve;
    })
  }

  submit(value: T): void {
    this.dlgRef.current.close();
    this.resolve!(value);
    this.resolve = null;
  }
}