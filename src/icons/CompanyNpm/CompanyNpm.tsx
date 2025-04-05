/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const CompanyNpm = ({ className }: Props): React.JSX.Element => {
  return (
    <svg
      className={`company-npm ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 25 24"
      width="25"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        clipRule="evenodd"
        d="M3.5 3V21H21.5V3H3.5ZM18.125 6.375H6.875V17.625H12.5V8.625H15.875V17.625H18.125V6.375Z"
        fill="#313A34"
        fillRule="evenodd"
      />
    </svg>
  );
};
