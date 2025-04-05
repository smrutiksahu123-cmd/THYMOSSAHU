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

export const Monotone01Check5 = ({
  color = "#C5C8C6",
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`monotone-01-check-5 ${className}`}
      fill="none"
      height="25"
      viewBox="0 0 24 25"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M4 13.75L4.47452 14.2245C6.05859 15.8086 6.85062 16.6006 7.76393 16.8974C8.56731 17.1584 9.43269 17.1584 10.2361 16.8974C11.1494 16.6006 11.9414 15.8086 13.5255 14.2245L21 6.75"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};

Monotone01Check5.propTypes = {
  color: PropTypes.string,
};
