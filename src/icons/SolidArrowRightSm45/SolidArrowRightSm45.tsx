/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";

interface Props {
  color: string;
  className?: string | string[];
}

export const SolidArrowRightSm45 = ({
  color = "white",
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`solid-arrow-right-sm-45 ${className}`}
      fill="none"
      height="25"
      viewBox="0 0 24 25"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M4.19808 13.75C4.21853 13.8292 4.24145 13.9079 4.26684 13.9861C4.39527 14.3813 4.644 14.799 5.14523 15.3894C5.65404 15.9887 6.36225 16.698 7.36396 17.6997L9.70711 20.0429C10.0976 20.4334 10.0976 21.0666 9.70711 21.4571C9.31658 21.8476 8.68342 21.8476 8.29289 21.4571L5.91881 19.083C4.95498 18.1192 4.18845 17.3527 3.62055 16.6837C3.03901 15.9987 2.60724 15.3505 2.36473 14.6041C2.21103 14.1311 2.11766 13.6437 2.08463 13.1532C2.03022 13.0299 2 12.8935 2 12.75C2 12.6065 2.03022 12.4701 2.08463 12.3468C2.11766 11.8563 2.21103 11.3689 2.36473 10.8959C2.60724 10.1495 3.03901 9.5013 3.62055 8.81627C4.18845 8.14732 4.95498 7.3808 5.9188 6.41699L8.29289 4.04289C8.68342 3.65237 9.31658 3.65237 9.70711 4.04289C10.0976 4.43342 10.0976 5.06658 9.70711 5.45711L7.36396 7.80025C6.36225 8.80196 5.65404 9.51127 5.14523 10.1106C4.644 10.701 4.39527 11.1187 4.26684 11.5139C4.24145 11.5921 4.21853 11.6708 4.19808 11.75H21C21.5523 11.75 22 12.1977 22 12.75C22 13.3023 21.5523 13.75 21 13.75H4.19808Z"
        fill={color}
      />
    </svg>
  );
};

SolidArrowRightSm45.propTypes = {
  color: PropTypes.string,
};
