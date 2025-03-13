/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidMenu: string;
}

export const SolidMenu = ({
  className,
  solidMenu = "/img/solid-22-menu.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-menu ${className}`}
      alt="Solid menu"
      src={solidMenu}
    />
  );
};

SolidMenu.propTypes = {
  solidMenu: PropTypes.string,
};
