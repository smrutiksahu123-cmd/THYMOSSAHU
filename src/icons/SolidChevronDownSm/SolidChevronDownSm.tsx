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

export const SolidChevronDownSm = ({
  color = "#313A34",
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`solid-chevron-down-sm ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        clipRule="evenodd"
        d="M18.7071 9.29289C19.0976 9.68342 19.0976 10.3166 18.7071 10.7071L17.2023 12.2119C16.436 12.9782 15.8179 13.5964 15.2764 14.056C14.7189 14.5293 14.1773 14.893 13.5451 15.0984C12.5409 15.4247 11.4591 15.4247 10.4549 15.0984C9.82271 14.893 9.28106 14.5293 8.72358 14.056C8.18213 13.5964 7.56401 12.9782 6.79765 12.2119L5.29289 10.7071C4.90237 10.3166 4.90237 9.68342 5.29289 9.29289C5.68342 8.90237 6.31658 8.90237 6.70711 9.29289L8.18162 10.7674C8.98532 11.5711 9.54612 12.1308 10.0179 12.5313C10.4808 12.9243 10.7918 13.105 11.0729 13.1963C11.6755 13.3921 12.3245 13.3921 12.9271 13.1963C13.2082 13.105 13.5192 12.9243 13.9821 12.5313C14.4539 12.1308 15.0147 11.5711 15.8184 10.7674L17.2929 9.29289C17.6834 8.90237 18.3166 8.90237 18.7071 9.29289Z"
        fill={color}
        fillRule="evenodd"
      />
    </svg>
  );
};

SolidChevronDownSm.propTypes = {
  color: PropTypes.string,
};
