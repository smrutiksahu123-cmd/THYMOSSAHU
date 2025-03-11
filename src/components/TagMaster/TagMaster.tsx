/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { SolidStethoscope } from "../SolidStethoscope";
import "./style.css";

interface Props {
  size: "sm" | "xs" | "lg" | "two-xl" | "xl" | "md";
  style: "primary" | "outlined" | "subtle";
  type: "text-icon-left" | "text-icon-both" | "text-only" | "text-icon-right";
  className: any;
  pricingClassName: any;
  text: string;
}

export const TagMaster = ({
  size,
  style,
  type,
  className,
  pricingClassName,
  text = "Category",
}: Props): JSX.Element => {
  return (
    <div
      className={`tag-master size-2-${size} ${type} style-${style} ${className}`}
    >
      {["text-icon-left", "text-icon-right", "text-only"].includes(type) && (
        <div className={`pricing ${pricingClassName}`}>
          {type === "text-only" && <>{text}</>}

          {type === "text-icon-left" && (
            <SolidStethoscope
              className={`${["lg", "md"].includes(size) ? "class-3" : (["two-xl", "xl"].includes(size)) ? "class-4" : "class-5"}`}
              solidStethoscope={
                style === "primary" && ["sm", "xs"].includes(size)
                  ? "/static/img/solid-35-stethoscope-1.png"
                  : (size === "lg" && style === "outlined") ||
                      (size === "lg" && style === "subtle") ||
                      (size === "md" && style === "outlined") ||
                      (size === "md" && style === "subtle")
                    ? "/static/img/solid-35-stethoscope-6.png"
                    : style === "primary" && ["lg", "md"].includes(size)
                      ? "/static/img/solid-35-stethoscope-7.png"
                      : (size === "two-xl" && style === "outlined") ||
                          (size === "two-xl" && style === "subtle") ||
                          (size === "xl" && style === "outlined") ||
                          (size === "xl" && style === "subtle")
                        ? "/static/img/solid-35-stethoscope-12.png"
                        : style === "primary" && ["two-xl", "xl"].includes(size)
                          ? "/static/img/solid-35-stethoscope-13.png"
                          : "/static/img/solid-35-stethoscope.png"
              }
            />
          )}

          {["text-icon-left", "text-icon-right"].includes(type) && (
            <div className="pricing-2">{text}</div>
          )}

          {type === "text-icon-right" && (
            <img
              className="solid-close"
              alt="Solid close"
              src={
                style === "primary" && ["sm", "xs"].includes(size)
                  ? "/static/img/solid-02-close-1.png"
                  : (size === "lg" && style === "outlined") ||
                      (size === "lg" && style === "subtle") ||
                      (size === "md" && style === "outlined") ||
                      (size === "md" && style === "subtle")
                    ? "/static/img/solid-02-close-8.png"
                    : style === "primary" && ["lg", "md"].includes(size)
                      ? "/static/img/solid-02-close-9.png"
                      : (size === "two-xl" && style === "outlined") ||
                          (size === "two-xl" && style === "subtle") ||
                          (size === "xl" && style === "outlined") ||
                          (size === "xl" && style === "subtle")
                        ? "/static/img/solid-02-close-16.png"
                        : style === "primary" && ["two-xl", "xl"].includes(size)
                          ? "/static/img/solid-02-close-17.png"
                          : "/static/img/solid-02-close.png"
              }
            />
          )}
        </div>
      )}

      {type === "text-icon-both" && (
        <>
          <div className="frame-6">
            <SolidStethoscope
              className={`${["lg", "md"].includes(size) ? "class-3" : (["two-xl", "xl"].includes(size)) ? "class-4" : "class-5"}`}
              solidStethoscope={
                style === "primary" && ["sm", "xs"].includes(size)
                  ? "/static/img/solid-35-stethoscope-1.png"
                  : (size === "lg" && style === "outlined") ||
                      (size === "lg" && style === "subtle") ||
                      (size === "md" && style === "outlined") ||
                      (size === "md" && style === "subtle")
                    ? "/static/img/solid-35-stethoscope-6.png"
                    : style === "primary" && ["lg", "md"].includes(size)
                      ? "/static/img/solid-35-stethoscope-7.png"
                      : (size === "two-xl" && style === "outlined") ||
                          (size === "two-xl" && style === "subtle") ||
                          (size === "xl" && style === "outlined") ||
                          (size === "xl" && style === "subtle")
                        ? "/static/img/solid-35-stethoscope-12.png"
                        : style === "primary" && ["two-xl", "xl"].includes(size)
                          ? "/static/img/solid-35-stethoscope-13.png"
                          : "/static/img/solid-35-stethoscope.png"
              }
            />
            <div className="pricing-3">{text}</div>
          </div>

          <img
            className="solid-close-2"
            alt="Solid close"
            src={
              (size === "sm" && style === "outlined") ||
              (size === "sm" && style === "subtle") ||
              (size === "xs" && style === "outlined") ||
              (size === "xs" && style === "subtle")
                ? "/static/img/solid-02-close.png"
                : style === "primary" && ["sm", "xs"].includes(size)
                  ? "/static/img/solid-02-close-1.png"
                  : style === "primary" && ["lg", "md", "xl"].includes(size)
                    ? "/static/img/solid-02-close-9.png"
                    : size === "two-xl" &&
                        ["outlined", "subtle"].includes(style)
                      ? "/static/img/solid-02-close-16.png"
                      : style === "primary" && size === "two-xl"
                        ? "/static/img/solid-02-close-17.png"
                        : "/static/img/solid-02-close-8.png"
            }
          />
        </>
      )}
    </div>
  );
};

TagMaster.propTypes = {
  size: PropTypes.oneOf(["sm", "xs", "lg", "two-xl", "xl", "md"]),
  style: PropTypes.oneOf(["primary", "outlined", "subtle"]),
  type: PropTypes.oneOf([
    "text-icon-left",
    "text-icon-both",
    "text-only",
    "text-icon-right",
  ]),
  text: PropTypes.string,
};
