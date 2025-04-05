/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const Monotone18ChevronDoubleDownSm = ({
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`monotone-18-chevron-double-down-sm ${className}`}
      fill="none"
      height="25"
      viewBox="0 0 24 25"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M6 13.75L7.47451 15.2245C9.05858 16.8086 9.85062 17.6006 10.7639 17.8974C11.5673 18.1584 12.4327 18.1584 13.2361 17.8974C14.1494 17.6006 14.9414 16.8086 16.5255 15.2245L18 13.75"
        stroke="#313A34"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />

      <path
        className="path-2"
        d="M6 7.75L7.47451 9.22451C9.05858 10.8086 9.85062 11.6006 10.7639 11.8974C11.5673 12.1584 12.4327 12.1584 13.2361 11.8974C14.1494 11.6006 14.9414 10.8086 16.5255 9.22452L18 7.75"
        stroke="#313A34"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};
