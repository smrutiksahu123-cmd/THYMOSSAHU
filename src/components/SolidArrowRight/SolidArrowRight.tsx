/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidArrowRight: string;
}

export const SolidArrowRight = ({
  className,
  solidArrowRight = "/img/solid-04-arrow-right-sm.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-arrow-right ${className}`}
      alt="Solid arrow right"
      src={solidArrowRight}
    />
  );
};

SolidArrowRight.propTypes = {
  solidArrowRight: PropTypes.string,
};
