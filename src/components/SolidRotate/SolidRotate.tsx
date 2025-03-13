/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidRotate: string;
}

export const SolidRotate = ({
  className,
  solidRotate = "/img/solid-37-rotate-right.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-rotate ${className}`}
      alt="Solid rotate"
      src={solidRotate}
    />
  );
};

SolidRotate.propTypes = {
  solidRotate: PropTypes.string,
};
