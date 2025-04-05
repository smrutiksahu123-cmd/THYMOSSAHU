/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const CompanyLetterboxd = ({ className }: Props): React.JSX.Element => {
  return (
    <svg
      className={`company-letterboxd ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 25 24"
      width="25"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        clipRule="evenodd"
        d="M12.5 22C6.97715 22 2.5 17.5228 2.5 12C2.5 6.47715 6.97715 2 12.5 2C18.0228 2 22.5 6.47715 22.5 12C22.5 17.5228 18.0228 22 12.5 22ZM9.1 6.12V17.32H16.6663V14.524H12.009V6.12H9.1Z"
        fill="#313A34"
        fillRule="evenodd"
      />
    </svg>
  );
};
