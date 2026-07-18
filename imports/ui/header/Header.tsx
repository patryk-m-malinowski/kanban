import React from 'react';
import Tippy from "@tippyjs/react";
import { useHeaderApiDispatch } from './HeaderApiProvider';
import { ThemeSelector } from "./ThemeSelector";
import { useMatch } from 'react-router';

export function Header({ username }: { username: string }) {
  let dispatch = useHeaderApiDispatch();
  let isApp = useMatch("/app")

  return <>
    <div className="com-patrykmalinowski-pomidor-header">
      <div className="com-patrykmalinowski-pomidor-header-left overflow-hidden flex items-center gap-2.5">
        <div className="com-patrykmalinowski-pomidor-header-left__logo-container">
          <img src="/ltf-logo-64.jpg" alt="LTF Logo" className="com-patrykmalinowski-pomidor-header-left__logo" />
        </div>
        <h1 className="com-patrykmalinowski-pomidor-header-left__title-text margin-0">Pomidor</h1>
        {isApp && username && <p className="com-patrykmalinowski-pomidor-header-left__welcome-text text-nowrap hidden lg:block">Welcome, {username}</p>}
      </div>
      <div className="com-patrykmalinowski-pomidor-header__right flex gap-1">
        <div id="pomidor-portal-header-right" className="h-full" ref={node => dispatch({ headerRightElem: node })} >
        </div>
        <Tippy content="Select theme">
          <div className="com-patrykmalinowski-pomidor-header-theme-selector flex justify-stretch items-stretch">
            <ThemeSelector />
          </div>
        </Tippy>
      </div>
    </div>
    <div ref={node => dispatch({ menuElem: node })} id="pomidor-portal-header-menu" ></div>
  </>;
}