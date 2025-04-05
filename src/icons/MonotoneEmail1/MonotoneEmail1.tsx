/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const MonotoneEmail1 = ({ className }: Props): React.JSX.Element => {
  return (
    <svg
      className={`monotone-email-1 ${className}`}
      fill="none"
      height="25"
      viewBox="0 0 24 25"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        className="rect"
        height="14"
        rx="6"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        width="18"
        x="3"
        y="5.5"
      />

      <path
        className="path-2"
        d="M5 7.5L5.21178 7.71178C7.58788 10.0879 8.77593 11.2759 10.1459 11.7211C11.351 12.1126 12.649 12.1126 13.8541 11.7211C15.2241 11.2759 16.4121 10.0879 18.7882 7.71178L19 7.5"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};
