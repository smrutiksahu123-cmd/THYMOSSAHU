/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  monotoneChart: string;
}

export const MonotoneChart = ({
  className,
  monotoneChart = "/img/monotone-13-chart-mix.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`monotone-chart ${className}`}
      alt="Monotone chart"
      src={monotoneChart}
    />
  );
};

MonotoneChart.propTypes = {
  monotoneChart: PropTypes.string,
};
