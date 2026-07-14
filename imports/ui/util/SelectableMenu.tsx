import React from "react";

export interface SelectableMenuProps {
  children: React.ReactElement[],
  selection: string,
  onChangeSelection: ((s: string) => void)
}

/**
 * A component used for a menu with options of which one can be selected.
 * Put your menu options into the children of this component.
 * Each child must have a 'data-pomidor-selectable-menu-id' attribute set to the id of the option which the selection will be set to.
 */
export function SelectableMenu(props: SelectableMenuProps) {
  return <div className="com-patrykmalinowski-pomidor-selectable-menu">
    {props.children.map((child: React.ReactElement) => {
      let cssClass = "com-patrykmalinowski-pomidor-selectable-menu__item";
      let key = child.props["data-pomidor-selectable-menu-id"];
      let className = cssClass + (key === props.selection ? ` ${cssClass}--selected` : "");
      return <div key={key} className={className} onClick={() => props.onChangeSelection(key)}>
        {child}
      </div>;
    })}
  </div>;
};