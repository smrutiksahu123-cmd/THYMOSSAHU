/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  subtractClassName?: string | string[];
  subtract: string;
}

export const SolidApple = ({
  className,
  subtractClassName,
  subtract = "/img/subtract-1.png",
}: Props): React.JSX.Element => {
  return (
    <div className={`solid-apple ${className}`}>
      <img
        className={`subtract ${subtractClassName}`}
        alt="Subtract"
        src={subtract}
      />
    </div>
  );
};

SolidApple.propTypes = {
  subtract: PropTypes.string,
};
