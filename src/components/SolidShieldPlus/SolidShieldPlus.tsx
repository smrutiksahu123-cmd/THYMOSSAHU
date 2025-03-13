/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidShieldPlus: string;
}

export const SolidShieldPlus = ({
  className,
  solidShieldPlus = "/img/solid-26-shield-plus.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-shield-plus ${className}`}
      alt="Solid shield plus"
      src={solidShieldPlus}
    />
  );
};

SolidShieldPlus.propTypes = {
  solidShieldPlus: PropTypes.string,
};
