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

export const Solid02Close16 = ({
  color = "#A2A9A4",
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`solid-02-close-16 ${className}`}
      fill="none"
      height="20"
      viewBox="0 0 21 20"
      width="21"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M14.9111 4.41107C15.2365 4.08563 15.7641 4.08563 16.0896 4.41107C16.415 4.73651 16.415 5.26414 16.0896 5.58958L11.6788 10.0003L16.0896 14.4111C16.415 14.7365 16.415 15.2641 16.0896 15.5896C15.7641 15.915 15.2365 15.915 14.9111 15.5896L10.5003 11.1788L6.08958 15.5896C5.76414 15.915 5.23651 15.915 4.91107 15.5896C4.58563 15.2641 4.58563 14.7365 4.91107 14.4111L9.32181 10.0003L4.91107 5.58958C4.58563 5.26414 4.58563 4.73651 4.91107 4.41107C5.23651 4.08563 5.76415 4.08563 6.08958 4.41107L10.5003 8.82181L14.9111 4.41107Z"
        fill={color}
      />
    </svg>
  );
};

Solid02Close16.propTypes = {
  color: PropTypes.string,
};
