/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";

interface Props {
  color: string;
  className?: string | string[];
}

export const Monotone80Minus8 = ({
  color = "#C5C8C6",
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`monotone-80-minus-8 ${className}`}
      fill="none"
      height="13"
      viewBox="0 0 12 13"
      width="12"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M1.5 6.5H10.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};

Monotone80Minus8.propTypes = {
  color: PropTypes.string,
};
