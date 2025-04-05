/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import { Monotone01Check } from "../../icons/Monotone01Check";
import { Monotone01Check5 } from "../../icons/Monotone01Check5";
import { Monotone80Minus8 } from "../../icons/Monotone80Minus8";
import "./style.css";
import React from "react";

interface Props {
  size: "md" | "lg" | "sm";
  state: "disabled" | "hover" | "default";
  isIndeterminate?: boolean;
  isChecked?: boolean;
}

export const Checkbox = ({
  size,
  state,
  isIndeterminate,
  isChecked,
}: Props): React.JSX.Element => {
  return (
    <div className={`checkbox size-${size} ${state} is-checked-${isChecked}`}>
      {isChecked && !isIndeterminate && size === "sm" && (
        <Monotone01Check
          className="monotone-check"
          color={state === "disabled" ? "#C5C8C6" : "#84CC16"}
        />
      )}

      {isIndeterminate && (
        <Monotone80Minus8
          className={`${size === "md" ? "class-3" : (size === "lg") ? "class-4" : "monotone-check"}`}
          color={state === "disabled" ? "#C5C8C6" : "#84CC16"}
        />
      )}

      {isChecked && !isIndeterminate && ["lg", "md"].includes(size) && (
        <Monotone01Check5
          className={`${size === "lg" ? "class-4" : "class-3"}`}
          color={state === "disabled" ? "#C5C8C6" : "#84CC16"}
        />
      )}
    </div>
  );
};

Checkbox.propTypes = {
  size: PropTypes.oneOf(["md", "lg", "sm"]),
  state: PropTypes.oneOf(["disabled", "hover", "defaut"]),
  isIndeterminate: PropTypes.bool,
  isChecked: PropTypes.bool,
};
