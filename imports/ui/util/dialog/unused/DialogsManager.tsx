interface DialogsMgrApi {
  openDlg<T>(component: React.ComponentType<any>, props: any): Promise<T | null>;
}