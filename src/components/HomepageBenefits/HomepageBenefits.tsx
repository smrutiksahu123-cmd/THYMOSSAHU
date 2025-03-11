/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { ButtonIconFab } from "../ButtonIconFab";
import { SolidLightBulb } from "../SolidLightBulb";
import "./style.css";

interface Props {
  isMobile: boolean;
  className: any;
  buttonIconFab: JSX.Element;
  text: string;
  text1: string;
  buttonIconFabSizeStyleClassName: any;
}

export const HomepageBenefits = ({
  isMobile,
  className,
  buttonIconFab = (
    <SolidLightBulb
      className="solid-12-light-bulb"
      solidLightBulb="/static/img/solid-arrow-right-sm-8.png"
    />
  ),
  text = "Cutting-Edge AI Technology",
  text1 = "Osler harnesses the power of advanced artificial intelligence to revolutionize healthcare",
  buttonIconFabSizeStyleClassName,
}: Props): JSX.Element => {
  return (
    <div className={`homepage-benefits is-mobile-13-${isMobile} ${className}`}>
      <div className="content-5">
        <ButtonIconFab
          className={buttonIconFabSizeStyleClassName}
          override={buttonIconFab}
          size="xl"
          style="primary"
        />
        <div className="text-4">
          <div className="cutting-edge-AI">{text}</div>

          <p className="osler-harnesses-the">{text1}</p>
        </div>
      </div>
    </div>
  );
};

HomepageBenefits.propTypes = {
  isMobile: PropTypes.bool,
  text: PropTypes.string,
  text1: PropTypes.string,
};
