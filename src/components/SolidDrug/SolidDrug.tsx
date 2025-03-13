/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidDrug: string;
}

export const SolidDrug = ({
  className,
  solidDrug = "/img/solid-71-drug-container.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-drug ${className}`}
      alt="Solid drug"
      src={solidDrug}
    />
  );
};

SolidDrug.propTypes = {
  solidDrug: PropTypes.string,
};
