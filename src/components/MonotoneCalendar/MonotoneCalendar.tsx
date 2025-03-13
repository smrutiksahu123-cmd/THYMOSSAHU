/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  monotoneCalendar: string;
}

export const MonotoneCalendar = ({
  className,
  monotoneCalendar = "/img/monotone-29-calendar.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`monotone-calendar ${className}`}
      alt="Monotone calendar"
      src={monotoneCalendar}
    />
  );
};

MonotoneCalendar.propTypes = {
  monotoneCalendar: PropTypes.string,
};
