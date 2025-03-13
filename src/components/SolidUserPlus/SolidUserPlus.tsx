/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidUserPlus: string;
}

export const SolidUserPlus = ({
  className,
  solidUserPlus = "/img/solid-41-user-plus-health.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-user-plus ${className}`}
      alt="Solid user plus"
      src={solidUserPlus}
    />
  );
};

SolidUserPlus.propTypes = {
  solidUserPlus: PropTypes.string,
};
