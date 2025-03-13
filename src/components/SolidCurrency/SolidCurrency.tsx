/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidCurrency: string;
}

export const SolidCurrency = ({
  className,
  solidCurrency = "/img/solid-67-currency-dollar.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-currency ${className}`}
      alt="Solid currency"
      src={solidCurrency}
    />
  );
};

SolidCurrency.propTypes = {
  solidCurrency: PropTypes.string,
};
