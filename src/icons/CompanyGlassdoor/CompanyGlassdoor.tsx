/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const CompanyGlassdoor = ({ className }: Props): React.JSX.Element => {
  return (
    <svg
      className={`company-glassdoor ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 25 24"
      width="25"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M16.7579 19.1445H5.40625C5.40625 20.723 6.67475 22 8.24487 22H16.7579C18.3252 22 19.5937 20.7202 19.5937 19.1445V7.41226C19.5937 7.35588 19.5486 7.30515 19.4922 7.30515H16.8594C16.803 7.30515 16.7579 7.35307 16.7579 7.40944V19.1416V19.1445ZM16.7579 2C18.3252 2 19.5937 3.27977 19.5937 4.85835H8.24487V16.5906C8.24487 16.6469 8.19695 16.6949 8.14057 16.6949H5.51055C5.45417 16.6949 5.40625 16.6469 5.40625 16.5906V4.85835C5.40625 3.27977 6.67475 2 8.24487 2H16.7579Z"
        fill="#313A34"
      />
    </svg>
  );
};
