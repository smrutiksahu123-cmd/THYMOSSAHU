/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { ButtonIconFab } from "../ButtonIconFab";
import { LogoHorizontal } from "../LogoHorizontal";
import { LogoThymosWhite } from "../LogoThymosWhite";
import { SolidEmail } from "../SolidEmail";
import { SolidMenu } from "../SolidMenu";
import "./style.css";

interface Props {
  style: "two" | "three" | "one";
  isMobile: boolean;
  className: any;
  buttonIconFab: JSX.Element;
  override: JSX.Element;
}

export const TopNavNewBlack = ({
  style,
  isMobile,
  className,
  buttonIconFab = (
    <SolidMenu
      className="solid-arrow-right-sm-2"
      solidMenu="/static/img/solid-arrow-right-sm-85.png"
    />
  ),
  override = (
    <SolidEmail
      className="solid-arrow-right-sm-2"
      solidEmail="/static/img/solid-arrow-right-sm.png"
    />
  ),
}: Props): JSX.Element => {
  return (
    <div
      className={`top-nav-new-black ${style} is-mobile-${isMobile} ${className}`}
    >
      {((isMobile && style === "two") || (!isMobile && style === "three")) && (
        <>
          <div className="frame-51">
            {style === "three" && (
              <div className="div">
                <LogoHorizontal
                  className="logo-horizontal-instance"
                  hasOsler={false}
                />
                <div className="horizontal-thymos">
                  <div className="div-wrapper">
                    <div className="text-wrapper-2">thymos</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="frame-2">
            {style === "three" && (
              <>
                <div className="text-wrapper-3">Main Menu</div>

                <ButtonIconFab
                  className="button-icon-FAB-instance"
                  override={
                    <SolidMenu
                      className="solid-arrow-right-sm-2"
                      solidMenu="/static/img/solid-arrow-right-sm-85.png"
                    />
                  }
                  size="lg"
                  style="primary"
                />
              </>
            )}

            {style === "two" && (
              <>
                <div className="text-wrapper-4">Main Menu</div>

                <SolidMenu
                  className="instance-node"
                  solidMenu="/static/img/solid-arrow-right-sm-12.png"
                />
              </>
            )}
          </div>
        </>
      )}

      {style === "three" && isMobile && (
        <ButtonIconFab
          className="button-icon-FAB-2"
          override={
            <SolidMenu
              className="solid-arrow-right-sm-2"
              solidMenu="/static/img/solid-arrow-right-sm-85.png"
            />
          }
          size="lg"
          style="primary"
        />
      )}

      {isMobile && ["one", "three"].includes(style) && (
        <div className="frame-3">
          {style === "three" && (
            <div className="div">
              <LogoHorizontal
                className="logo-horizontal-instance"
                hasOsler={false}
              />
              <div className="horizontal-thymos">
                <div className="div-wrapper">
                  <div className="text-wrapper-2">thymos</div>
                </div>
              </div>
            </div>
          )}

          {style === "one" && (
            <LogoThymosWhite className="logo-thymos-white-instance" />
          )}
        </div>
      )}

      {style === "one" && (
        <ButtonIconFab
          className={`${!isMobile ? "class" : "class-2"}`}
          override={!isMobile ? buttonIconFab : override}
          size="lg"
          style="primary"
        />
      )}

      {style === "one" && !isMobile && (
        <ButtonIconFab
          className="button-icon-FAB-3"
          override={override}
          size="lg"
          style="primary"
        />
      )}

      {!isMobile && ["one", "two"].includes(style) && (
        <div className="logo-thymos-white-wrapper">
          <LogoThymosWhite className="logo-thymos-white-instance" />
        </div>
      )}

      {style === "two" && !isMobile && (
        <>
          <div className="frame-4">
            <div className="text-wrapper-5">Main Menu</div>

            <SolidMenu
              className="instance-node"
              solidMenu="/static/img/solid-arrow-right-sm-12.png"
            />
          </div>

          <div className="frame-5">
            <SolidEmail
              className="instance-node"
              solidEmail="/static/img/solid-arrow-right-sm.png"
            />
            <img
              className="img"
              alt="Solid arrow right sm"
              src="/static/img/solid-arrow-right-sm-14.png"
            />

            <img
              className="img"
              alt="Solid arrow right sm"
              src="/static/img/solid-arrow-right-sm-15.png"
            />
          </div>
        </>
      )}

      {style === "one" && isMobile && (
        <ButtonIconFab
          className="button-icon-FAB-4"
          override={
            <SolidMenu
              className="solid-arrow-right-sm-2"
              solidMenu="/static/img/solid-arrow-right-sm-85.png"
            />
          }
          size="lg"
          style="primary"
        />
      )}
    </div>
  );
};

TopNavNewBlack.propTypes = {
  style: PropTypes.oneOf(["two", "three", "one"]),
  isMobile: PropTypes.bool,
};
