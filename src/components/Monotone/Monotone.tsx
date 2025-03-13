/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  monotone: string;
}

export const Monotone = ({
  className,
  monotone = "/img/monotone-08-processor.png",
}: Props): React.JSX.Element => {
  return (
    <img className={`monotone ${className}`} alt="Monotone" src={monotone} />
  );
};

Monotone.propTypes = {
  monotone: PropTypes.string,
};
