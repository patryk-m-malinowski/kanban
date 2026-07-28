import React from "react";
import { StackLayout, StackPage } from "./StackLayout";

interface TabProps {
  id: string;
  children?: React.ReactNode;
}

interface TabViewProps {
  /**
   * The tabs that this can show.
   * Must be `Tab` components.
   */
  children: React.ReactNode;
  /**
   * The ID of the currently selected (opened) tab. This should match one ID of one of the `Tab` children.
   */
  selection: string;
}

/**
 * A component that organizes multiple UI pages into tabs, showing only the currently open tab.
  * Each child must be a `Tab` with an `id` matching the `selection` prop.
 * @param props 
 */
export function TabView(props: TabViewProps) {
  const tabs = React.Children.toArray(props.children).filter((child): child is React.ReactElement<TabProps> =>
    React.isValidElement<TabProps>(child) && child.type === Tab
  );

  return (
    <div className="flex flex-col gap-1.5">
      <div role="tablist" className="flex flex-wrap gap-1">
        {tabs.map((tab) => {
          const isSelected = tab.props.id === props.selection;
          return (
            <div
              key={tab.props.id}
              role="tab"
              aria-selected={isSelected}
              className={`rounded px-2 py-1 text-sm ${isSelected
                ? "bg-(--avocado-color-selection)"
                : "bg-(--avocado-color-box) border border-(--avocado-color-box-border)"
                }`}
            >
              {tab.props.id}
            </div>
          );
        })}
      </div>
      <StackLayout selection={props.selection}>
        {tabs.map((tab) => (
          <StackPage key={tab.props.id} id={tab.props.id}>
            {tab.props.children}
          </StackPage>
        ))}
      </StackLayout>
    </div>
  );
}

export function Tab(props: TabProps) {
  return <>{props.children}</>;
}