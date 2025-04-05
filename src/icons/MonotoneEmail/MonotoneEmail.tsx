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

export const MonotoneEmail = ({
  color = "white",
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`monotone-email ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        className="rect"
        height="14"
        rx="6"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        width="18"
        x="3"
        y="5"
      />

      <path
        className="path-2"
        d="M5 7L5.21178 7.21178C7.58788 9.58788 8.77593 10.7759 10.1459 11.2211C11.351 11.6126 12.649 11.6126 13.8541 11.2211C15.2241 10.7759 16.4121 9.58788 18.7882 7.21178L19 7"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};

MonotoneEmail.propTypes = {
  color: PropTypes.string,
};
