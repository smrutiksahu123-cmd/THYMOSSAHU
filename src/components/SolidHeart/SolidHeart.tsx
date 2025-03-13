/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidHeart: string;
}

export const SolidHeart = ({
  className,
  solidHeart = "/img/solid-15-heart.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-heart ${className}`}
      alt="Solid heart"
      src={solidHeart}
    />
  );
};

SolidHeart.propTypes = {
  solidHeart: PropTypes.string,
};
