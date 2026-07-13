import type { Page } from "./Page";
import React from "react";

interface Props {
  selectedPage: Page;
  pages: Record<string, Page>;
  onChangeSelectedPage: (page: Page) => void;
}

export const HeaderTabs = (props: Props) => {
  return <div className="com-patrykmalinowski-pomidor-header-tabs h-full flex">
    {
      Object.entries(props.pages).map(([id, page]) => {
        let classname = "com-patrykmalinowski-pomidor-header-tabs__button";
        if (props.selectedPage == page) {
          classname += ` ${classname}--selected`;
        }
        return <div
          key={id}
          className={classname + " flex justify-center min-h-12.5 items-center" + (page.title ? " w-[150px]" : " w-[50px]")}
          onMouseDown={() => props.onChangeSelectedPage(page)}
        >
          <page.icon className="text-2xl" />
          {page.title && <span className="w-1.25"></span>}
          {page.title}
        </div>
      })
    }
  </div>;
}
