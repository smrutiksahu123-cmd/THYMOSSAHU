/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const MonotoneEmail3 = ({ className }: Props): React.JSX.Element => {
  return (
    <svg
      className={`monotone-email-3 ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M8 9V7C8 6.07003 8 5.60504 8.10222 5.22354C8.37962 4.18827 9.18827 3.37962 10.2235 3.10222C10.605 3 11.07 3 12 3V3C12.93 3 13.395 3 13.7765 3.10222C14.8117 3.37962 15.6204 4.18827 15.8978 5.22354C16 5.60504 16 6.07003 16 7V9"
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
        y="9"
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
        y="13"
      />
    </svg>
  );
};
