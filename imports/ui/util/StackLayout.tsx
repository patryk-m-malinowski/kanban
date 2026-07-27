import React from "react";

interface StackPageProps {
  id: string;
  children?: React.ReactNode;
}

interface StackLayoutProps {
  /**
   * The pages that this can show.
   * Each child must be a `StackPage` with an `id` matching the `selection` prop.
   */
  children: React.ReactNode;
  /**
   * The ID of the currently selected page. This should match one of the keys in the `pages` prop.
   */
  selection: string | null;
}

/**
 * Displays a stack of pages (like Qt's QStackedWidget), showing only the currently selected page.
 * It's sized so that it encompasses all the pages 'stacked' on top of each other.
 * @param props 
 */
export function StackLayout(props: StackLayoutProps) {
  const pages = React.Children.toArray(props.children).filter((child): child is React.ReactElement<StackPageProps> =>
    React.isValidElement<StackPageProps>(child) && child.type === StackPage
  );

  return (
    <div style={{ display: "grid" }}>
      {pages.map((page) => {
        const id = page.props.id;
        return (
          <div
            key={id}
            style={{
              gridArea: "1 / 1",
              opacity: id === props.selection ? 1 : 0,
              pointerEvents: id === props.selection ? "auto" : "none",
              zIndex: id === props.selection ? 1 : 0,
            }}
            aria-hidden={id === props.selection ? undefined : true}
          >
            {page.props.children}
          </div>
        );
      })}
    </div>
  );
}

export function StackPage(props: StackPageProps) {
  return <>{props.children}</>;
}