/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const CompanyTiktok = ({ className }: Props): React.JSX.Element => {
  return (
    <svg
      className={`company-tiktok ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 25 24"
      width="25"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M18.6154 6.00894C17.5381 5.30651 16.7605 4.18262 16.518 2.87246C16.4656 2.5894 16.4368 2.29807 16.4368 2H12.9984L12.9929 15.78C12.935 17.3231 11.665 18.5616 10.108 18.5616C9.62413 18.5616 9.16848 18.4406 8.76729 18.2295C7.8473 17.7454 7.21771 16.781 7.21771 15.6713C7.21771 14.0775 8.51437 12.7808 10.108 12.7808C10.4055 12.7808 10.6909 12.8299 10.9609 12.9145V9.40424C10.6815 9.3662 10.3977 9.34242 10.108 9.34242C6.61829 9.34242 3.7793 12.1816 3.7793 15.6713C3.7793 17.8124 4.84905 19.7072 6.48108 20.853C7.50906 21.5747 8.75948 22 10.108 22C13.5978 22 16.4368 19.161 16.4368 15.6713V8.68367C17.7854 9.65161 19.4376 10.222 21.2205 10.222V6.7836C20.2601 6.7836 19.3656 6.49808 18.6154 6.00894Z"
        fill="#313A34"
      />
    </svg>
  );
};
