/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { LogoPillow } from "../LogoPillow";
import "./style.css";

interface Props {
  className?: string | string[];
  logoPillowLogoPillowClassName?: string | string[];
  logoPillowLogoPillowClassNameOverride?: string | string[];
  visible?: boolean;
  visible1?: boolean;
  logoPillowDivClassName?: string | string[];
  logoPillowDivClassNameOverride?: string | string[];
}

export const Logomark = ({
  className,
  logoPillowLogoPillowClassName,
  logoPillowLogoPillowClassNameOverride,
  visible = true,
  visible1 = true,
  logoPillowDivClassName,
  logoPillowDivClassNameOverride,
}: Props): React.JSX.Element => {
  return (
    <div className={`logomark ${className}`}>
      <LogoPillow className={logoPillowLogoPillowClassName} />
      <LogoPillow className={logoPillowLogoPillowClassNameOverride} />

      {visible && <LogoPillow className={logoPillowDivClassName} />}

      {visible1 && <LogoPillow className={logoPillowDivClassNameOverride} />}
    </div>
  );
};

Logomark.propTypes = {
  visible: PropTypes.bool,
  visible1: PropTypes.bool,
};
