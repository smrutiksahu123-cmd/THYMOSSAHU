/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidCheck: string;
}

export const SolidCheck = ({
  className,
  solidCheck = "/img/solid-05-check-square.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-check ${className}`}
      alt="Solid check"
      src={solidCheck}
    />
  );
};

SolidCheck.propTypes = {
  solidCheck: PropTypes.string,
};
