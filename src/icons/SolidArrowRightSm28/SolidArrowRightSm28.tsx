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

export const SolidArrowRightSm28 = ({
  color = "#BEF264",
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`solid-arrow-right-sm-28 ${className}`}
      fill="none"
      height="20"
      viewBox="0 0 20 20"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M15.975 10.8337H2.49935C2.03911 10.8337 1.66602 10.4606 1.66602 10.0003C1.66602 9.54009 2.03911 9.16699 2.49935 9.16699H15.975C15.8931 8.94821 15.7416 8.70131 15.4421 8.3486C15.1084 7.95543 14.6419 7.4881 13.9722 6.81834L12.7434 5.58958C12.418 5.26414 12.418 4.73651 12.7434 4.41107C13.0689 4.08563 13.5965 4.08563 13.9219 4.41107L15.1759 5.66505C15.8145 6.30365 16.3297 6.81878 16.7127 7.26997C17.1071 7.73454 17.4102 8.18591 17.5814 8.71275C17.8533 9.5496 17.8533 10.451 17.5814 11.2879C17.4102 11.8147 17.1071 12.2661 16.7127 12.7307C16.3297 13.1819 15.8146 13.697 15.1759 14.3356L13.9219 15.5896C13.5965 15.915 13.0689 15.915 12.7434 15.5896C12.418 15.2641 12.418 14.7365 12.7434 14.4111L13.9722 13.1823C14.6419 12.5126 15.1084 12.0452 15.4421 11.652C15.7416 11.2993 15.8931 11.0524 15.975 10.8337Z"
        fill={color}
      />
    </svg>
  );
};

SolidArrowRightSm28.propTypes = {
  color: PropTypes.string,
};
