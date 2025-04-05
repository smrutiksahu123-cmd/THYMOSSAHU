/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const Monotone16Lock = ({ className }: Props): React.JSX.Element => {
  return (
    <svg
      className={`monotone-16-lock ${className}`}
      fill="none"
      height="25"
      viewBox="0 0 24 25"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M8 9.75V7.75C8 6.82003 8 6.35504 8.10222 5.97354C8.37962 4.93827 9.18827 4.12962 10.2235 3.85222C10.605 3.75 11.07 3.75 12 3.75V3.75C12.93 3.75 13.395 3.75 13.7765 3.85222C14.8117 4.12962 15.6204 4.93827 15.8978 5.97354C16 6.35504 16 6.82003 16 7.75V9.75"
        stroke="#313A34"
        strokeLinejoin="round"
        strokeWidth="2"
      />

      <rect
        className="rect"
        height="12"
        rx="4"
        stroke="#313A34"
        strokeLinejoin="round"
        strokeWidth="2"
        width="16"
        x="4"
        y="9.75"
      />

      <rect
        className="rect"
        height="4"
        rx="1.67"
        stroke="#313A34"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        width="4"
        x="10"
        y="13.75"
      />
    </svg>
  );
};
