/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  monotoneChevron: string;
}

export const MonotoneChevron = ({
  className,
  monotoneChevron = "/img/monotone-18-chevron-double-down-sm.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`monotone-chevron ${className}`}
      alt="Monotone chevron"
      src={monotoneChevron}
    />
  );
};

MonotoneChevron.propTypes = {
  monotoneChevron: PropTypes.string,
};
