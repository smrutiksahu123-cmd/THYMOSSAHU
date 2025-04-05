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

export const MonotoneArrowRightSm6 = ({
  color = "#84CC16",
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`monotone-arrow-right-sm-6 ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M3 12L20 12"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />

      <path
        className="path-2"
        d="M16 6L17.4745 7.47452C19.0586 9.05858 19.8506 9.85062 20.1474 10.7639C20.4084 11.5673 20.4084 12.4327 20.1474 13.2361C19.8506 14.1494 19.0586 14.9414 17.4745 16.5255L16 18"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};

MonotoneArrowRightSm6.propTypes = {
  color: PropTypes.string,
};
