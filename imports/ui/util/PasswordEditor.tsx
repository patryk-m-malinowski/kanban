import React, { forwardRef, useState } from "react";
import { IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export interface PasswordEditorProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> { }

export const PasswordEditor = forwardRef<HTMLInputElement, PasswordEditorProps>(function PasswordEditor(props, ref) {
  const [isVisible, setIsVisible] = useState(false);
  const { className, tabIndex, ...inputProps } = props;

  return (
    <span className="relative inline-flex w-full items-stretch">
      <input
        {...inputProps}
        ref={ref}
        type={isVisible ? "text" : "password"}
        tabIndex={tabIndex ?? 0}
        className={`m-0 h-8.75 w-full flex-1 bg-transparent px-2 pr-10 text-(--avocado-color-text) ${className ?? ""}`}
      />
      <span className="absolute right-0 top-1/2 -translate-y-1/2">
        <IconButton
          type="button"
          size="small"
          className="p-0! m-1! text-(--avocado-color-text)! hover:bg-transparent!"
          tabIndex={-1}
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setIsVisible((current) => !current)}
        >
          {isVisible ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
        </IconButton>
      </span>
    </span>
  );
});

export default PasswordEditor;
