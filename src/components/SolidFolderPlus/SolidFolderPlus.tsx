/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidFolderPlus: string;
}

export const SolidFolderPlus = ({
  className,
  solidFolderPlus = "/img/solid-56-folder-plus-health.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-folder-plus ${className}`}
      alt="Solid folder plus"
      src={solidFolderPlus}
    />
  );
};

SolidFolderPlus.propTypes = {
  solidFolderPlus: PropTypes.string,
};
