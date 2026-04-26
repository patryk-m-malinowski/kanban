
export interface Page {
  icon?: any;
  title?: string;
  component: () => React.JSX.Element;
}
