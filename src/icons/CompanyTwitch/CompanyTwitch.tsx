/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const CompanyTwitch = ({ className }: Props): React.JSX.Element => {
  return (
    <svg
      className={`company-twitch ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 25 24"
      width="25"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M7.50014 2L3.92871 5.57143V18.4286H8.21443V22L11.7859 18.4286H14.643L21.0716 12V2H7.50014ZM19.643 11.2857L16.7859 14.1429H13.9287L11.4287 16.6429V14.1429H8.21443V3.42857H19.643V11.2857Z"
        fill="#313A34"
      />

      <path
        className="path-2"
        d="M17.5001 5.92857H16.0716V10.2143H17.5001V5.92857Z"
        fill="#313A34"
      />

      <path
        className="path-2"
        d="M13.5716 5.92857H12.143V10.2143H13.5716V5.92857Z"
        fill="#313A34"
      />
    </svg>
  );
};
