/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  monotoneUser: string;
}

export const MonotoneUser = ({
  className,
  monotoneUser = "/img/monotone-13-user.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`monotone-user ${className}`}
      alt="Monotone user"
      src={monotoneUser}
    />
  );
};

MonotoneUser.propTypes = {
  monotoneUser: PropTypes.string,
};
