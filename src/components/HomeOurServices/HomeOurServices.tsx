/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { SolidArrowRight } from "../SolidArrowRight";
import { SolidStethoscope } from "../SolidStethoscope";
import "./style.css";

interface Props {
  isMobile: boolean;
  className?: string | string[];
  text?: string;
  text1?: string;
  text2?: string;
  buttonIconFabClassName?: string | string[];
  override?: React.JSX.Element;
}

export const HomeOurServices = ({
  isMobile,
  className,
  text = "Intelligent Virtual Consultations",
  text1 = "Our telehealth services provide convenient access to healthcare",
  text2 = "01",
  buttonIconFabClassName,
  override = (
    <SolidStethoscope
      className="solid-35-stethoscope"
      solidStethoscope="/img/solid-arrow-right-sm-10.png"
    />
  ),
}: Props): React.JSX.Element => {
  return (
    <div className={`home-our-services is-mobile-5-${isMobile} ${className}`}>
      <div className="content-4">
        <div className="element-2">{text2}</div>

        <div className="frame-8">
          <div
            className={`solid-arrow-right-sm-wrapper ${buttonIconFabClassName}`}
          >
            {override}
          </div>

          <div className="frame-9">
            <div className="intelligent-virtual">{text}</div>

            <div className="our-telehealth">
              {!isMobile && <p className="text-wrapper-28">{text1}</p>}

              {isMobile && (
                <p className="text-wrapper-28">
                  Our telehealth services provide convenient access to complete
                  healthcare.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <SolidArrowRight
        className="solid-arrow-right-instance"
        solidArrowRight="/img/solid-arrow-right-sm-19.png"
      />
    </div>
  );
};

HomeOurServices.propTypes = {
  isMobile: PropTypes.bool,
  text: PropTypes.string,
  text1: PropTypes.string,
  text2: PropTypes.string,
};
