import { Close, Search } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import React, { forwardRef } from "react";

export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  onSearch?: (value: string) => void;
  onClear?: () => void;
}

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(props, ref) {
  const { className, onSearch, onClear, onChange, onKeyDown, onFocus, onBlur, value, ...inputProps } = props;
  let inputElement: HTMLInputElement | null = null;
  let currentValue = typeof value === "string" ? value : "";

  function setInputRef(element: HTMLInputElement | null) {
    inputElement = element;
    if (typeof ref === "function") {
      ref(element);
    } else if (ref) {
      ref.current = element;
    }
  }

  function triggerSearch() {
    onSearch?.(inputElement?.value ?? currentValue);
  }

  function triggerClear() {
    onClear?.();
    onSearch?.("");
  }

  return (
    <span className="com-patrykmalinowski-avocado-searchfield relative inline-flex w-full items-stretch rounded-[5px] border border-(--avocado-color-text-input-border) bg-(--avocado-color-text-input-background) transition-colors focus-within:border-(--avocado-color-selection)">
      <input
        {...inputProps}
        ref={setInputRef}
        className={`com-patrykmalinowski-avocado-searchfield__field w-full flex-1 ${className ?? ""}`}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented && event.key === "Enter") {
            event.preventDefault();
            triggerSearch();
          }
        }}
      />
      <span className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center">
        <IconButton
          type="button"
          size="small"
          className="com-patrykmalinowski-avocado-searchfield__btn-search hidden lg:block hover:bg-transparent!"
          aria-label="Search"
          onMouseDown={(event) => event.preventDefault()}
          onClick={triggerSearch}
        >
          <Search fontSize="small" />
        </IconButton>
        <IconButton
          type="button"
          size="small"
          className="com-patrykmalinowski-avocado-searchfield__btn-clear hidden lg:block hover:bg-transparent!"
          aria-label="Clear search"
          disabled={!currentValue}
          onMouseDown={(event) => event.preventDefault()}
          onClick={triggerClear}
        >
          <Close fontSize="small" />
        </IconButton>
      </span>
    </span>
  );
});

export default SearchField;