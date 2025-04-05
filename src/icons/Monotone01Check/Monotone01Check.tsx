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

export const Monotone01Check = ({
  color = "#84CC16",
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`monotone-01-check ${className}`}
      fill="none"
      height="12"
      viewBox="0 0 12 12"
      width="12"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M2 6.5V6.5C2.79236 7.29236 3.18854 7.68854 3.63292 7.86641C4.18951 8.0892 4.81049 8.0892 5.36708 7.86641C5.81146 7.68854 6.20764 7.29236 7 6.5L10.5 3"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};

Monotone01Check.propTypes = {
  color: PropTypes.string,
};
