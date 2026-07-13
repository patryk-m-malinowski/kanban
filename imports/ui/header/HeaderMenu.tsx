import type { Page } from "./Page";
import React from "react";

interface Props {
  selectedPage: Page;
  pages: Record<string, Page>;
  onChangeSelectedPage: (page: Page) => void;
}

export const HeaderMenu = (props: Props) => {
  return <div className="relative">
    <div className="com-patrykmalinowski-pomidor-headermenu absolute w-screen">
      {
        Object.entries(props.pages).map(([id, page]) => {
          let classname = "com-patrykmalinowski-pomidor-headermenu__tab-button";
          if (props.selectedPage == page) {
            classname += ` ${classname}--selected`;
          }
          return <div
            key={id}
            className={classname + " flex w-full items-center justify-center gap-1 p-1"}
            onMouseDown={() => props.onChangeSelectedPage(page)}
          >
            <page.icon
              className="text-[1.5rem]"
            />
            <p>{page.title}</p>
          </div>
        })
      }
    </div>
  </div>
}