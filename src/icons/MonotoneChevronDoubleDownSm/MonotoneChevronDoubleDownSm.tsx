/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const MonotoneChevronDoubleDownSm = ({
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`monotone-chevron-double-down-sm ${className}`}
      fill="none"
      height="20"
      viewBox="0 0 20 20"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M5 10.8333L6.22876 12.0621C7.54882 13.3821 8.20885 14.0422 8.96994 14.2895C9.63942 14.507 10.3606 14.507 11.0301 14.2895C11.7912 14.0422 12.4512 13.3821 13.7712 12.0621L15 10.8333"
        stroke="#647067"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.66667"
      />

      <path
        className="path-2"
        d="M5 5.83334L6.22876 7.0621C7.54882 8.38216 8.20885 9.04219 8.96994 9.28949C9.63942 9.50701 10.3606 9.50701 11.0301 9.28949C11.7912 9.04219 12.4512 8.38216 13.7712 7.06211L15 5.83334"
        stroke="#A2A9A4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.66667"
      />
    </svg>
  );
};
