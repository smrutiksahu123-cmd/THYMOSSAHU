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

export const SocialMediaIcons20 = ({
  color = "white",
  className,
}: Props): React.JSX.Element => {
  return (
    <svg
      className={`social-media-icons-20 ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 25 24"
      width="25"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        d="M22.5 12.0607C22.5 6.504 18.0233 2 12.5 2C6.97667 2 2.5 6.504 2.5 12.0607C2.5 17.0833 6.156 21.2453 10.9373 22V14.9693H8.39867V12.06H10.9373V9.844C10.9373 7.32267 12.43 5.92933 14.7147 5.92933C15.808 5.92933 16.9533 6.126 16.9533 6.126V8.602H15.6913C14.4493 8.602 14.0627 9.378 14.0627 10.174V12.0607H16.836L16.3927 14.9687H14.0627V22C18.844 21.2453 22.5 17.0833 22.5 12.0607Z"
        fill={color}
      />
    </svg>
  );
};

SocialMediaIcons20.propTypes = {
  color: PropTypes.string,
};
