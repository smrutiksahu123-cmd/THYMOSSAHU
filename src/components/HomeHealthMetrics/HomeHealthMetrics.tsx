/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { Rectangle } from "../Rectangle";
import { SolidApple } from "../SolidApple";
import { SolidHeart } from "../SolidHeart";
import "./style.css";

interface Props {
  type: "hydration" | "heart-rate" | "steps" | "nutrition";
  className?: string | string[];
  solidHeartSolidHeart?: string;
  imageContainer?: string;
  divClassName?: string | string[];
  text?: string;
  solidAppleSubtract?: string;
  infoClassName?: string | string[];
  divClassNameOverride?: string | string[];
  text1?: string;
  divClassName1?: string | string[];
  text2?: string;
  rectangleRectangleClassName?: string | string[];
  rectangleRectangleClassNameOverride?: string | string[];
  rectangleDivClassName?: string | string[];
  rectangleDivClassNameOverride?: string | string[];
  rectangleRectangleClassName1?: string | string[];
  rectangleRectangleClassName2?: string | string[];
  rectangleRectangleClassName3?: string | string[];
  rectangleRectangleClassName4?: string | string[];
  rectangleRectangleClassName5?: string | string[];
  rectangleRectangleClassName6?: string | string[];
  rectangleRectangleClassName7?: string | string[];
  rectangleRectangleClassName8?: string | string[];
  rectangleRectangleClassName9?: string | string[];
  rectangleRectangleClassName10?: string | string[];
  rectangleRectangleClassName11?: string | string[];
  rectangleRectangleClassName12?: string | string[];
  rectangleRectangleClassName13?: string | string[];
  rectangleRectangleClassName14?: string | string[];
  rectangleRectangleClassName15?: string | string[];
  rectangleRectangleClassName16?: string | string[];
  rectangleRectangleClassName17?: string | string[];
  rectangleRectangleClassName18?: string | string[];
  rectangleRectangleClassName19?: string | string[];
  rectangleRectangleClassName20?: string | string[];
  rectangleRectangleClassName21?: string | string[];
  rectangleRectangleClassName22?: string | string[];
  rectangleRectangleClassName23?: string | string[];
  rectangleRectangleClassName24?: string | string[];
}

export const HomeHealthMetrics = ({
  type,
  className,
  solidHeartSolidHeart = "/img/monotone-chevron-left.png",
  imageContainer = "/img/image-container.png",
  divClassName,
  text = "Nutrition",
  solidAppleSubtract = "/img/subtract.png",
  infoClassName,
  divClassNameOverride,
  text1 = "1,575",
  divClassName1,
  text2 = "mcg",
  rectangleRectangleClassName,
  rectangleRectangleClassNameOverride,
  rectangleDivClassName,
  rectangleDivClassNameOverride,
  rectangleRectangleClassName1,
  rectangleRectangleClassName2,
  rectangleRectangleClassName3,
  rectangleRectangleClassName4,
  rectangleRectangleClassName5,
  rectangleRectangleClassName6,
  rectangleRectangleClassName7,
  rectangleRectangleClassName8,
  rectangleRectangleClassName9,
  rectangleRectangleClassName10,
  rectangleRectangleClassName11,
  rectangleRectangleClassName12,
  rectangleRectangleClassName13,
  rectangleRectangleClassName14,
  rectangleRectangleClassName15,
  rectangleRectangleClassName16,
  rectangleRectangleClassName17,
  rectangleRectangleClassName18,
  rectangleRectangleClassName19,
  rectangleRectangleClassName20,
  rectangleRectangleClassName21,
  rectangleRectangleClassName22,
  rectangleRectangleClassName23,
  rectangleRectangleClassName24,
}: Props): React.JSX.Element => {
  return (
    <div className={`home-health-metrics ${type} ${className}`}>
      <div className="content-2">
        {type === "heart-rate" && (
          <>
            <div className="text-2">
              <div className="title">
                <div className={`div-2 ${divClassName}`}>Heart Rate</div>

                <SolidHeart
                  className="solid-15-heart"
                  solidHeart={solidHeartSolidHeart}
                />
              </div>

              <div className={`info ${infoClassName}`}>
                <div className={`div-3 ${divClassNameOverride}`}>97</div>

                <div className={`text-wrapper-6 ${divClassName1}`}>bpm</div>
              </div>
            </div>

            <img
              className="image-container"
              alt="Image container"
              src={imageContainer}
            />
          </>
        )}

        {["hydration", "nutrition", "steps"].includes(type) && (
          <>
            <div className="text-3">
              <div className="title-2">
                {["hydration", "steps"].includes(type) && (
                  <>
                    <div className={`div-2 ${divClassName}`}>
                      {type === "steps" && <>Steps Taken</>}

                      {type === "hydration" && <>Hydration</>}
                    </div>

                    <img
                      className="monotone-chevron-2"
                      alt="Monotone chevron"
                      src={
                        type === "hydration"
                          ? "/img/monotone-chevron-left-2.png"
                          : "/img/monotone-chevron-left-1.png"
                      }
                    />
                  </>
                )}

                {type === "nutrition" && (
                  <>
                    <div className={`nutrition-2 ${divClassName}`}>{text}</div>

                    <SolidApple
                      className="solid-61-apple"
                      subtract={solidAppleSubtract}
                      subtractClassName="solid-apple-instance"
                    />
                  </>
                )}
              </div>

              <div className={`info-2 ${infoClassName}`}>
                <div className={`div-3 ${divClassNameOverride}`}>
                  {type === "steps" && <>1578</>}

                  {type === "hydration" && <>875</>}

                  {type === "nutrition" && <>{text1}</>}
                </div>

                <div className={`total ${divClassName1}`}>
                  {type === "steps" && <>total</>}

                  {type === "hydration" && <>ml</>}

                  {type === "nutrition" && <>{text2}</>}
                </div>
              </div>
            </div>

            <div className="image-container-2">
              {type === "steps" && (
                <>
                  <div className="rectangle-2" />

                  <div className="rectangle-3" />

                  <div className="rectangle-4" />

                  <div className="rectangle-5" />

                  <div className="rectangle-6" />

                  <div className="rectangle-7" />

                  <div className="rectangle-8" />
                </>
              )}

              {type === "hydration" && (
                <img className="group-2" alt="Group" src="/img/group.png" />
              )}

              {type === "nutrition" && (
                <div className="group-3">
                  <Rectangle className={rectangleRectangleClassName} />
                  <Rectangle className={rectangleRectangleClassNameOverride} />
                  <Rectangle className={rectangleDivClassName} />
                  <Rectangle className={rectangleDivClassNameOverride} />
                  <Rectangle className={rectangleRectangleClassName1} />
                  <Rectangle className={rectangleRectangleClassName2} />
                  <Rectangle className={rectangleRectangleClassName3} />
                  <Rectangle className={rectangleRectangleClassName4} />
                  <Rectangle className={rectangleRectangleClassName5} />
                  <Rectangle className={rectangleRectangleClassName6} />
                  <Rectangle className={rectangleRectangleClassName7} />
                  <Rectangle className={rectangleRectangleClassName8} />
                  <Rectangle className={rectangleRectangleClassName9} />
                  <Rectangle className={rectangleRectangleClassName10} />
                  <Rectangle className={rectangleRectangleClassName11} />
                  <Rectangle className={rectangleRectangleClassName12} />
                  <Rectangle className={rectangleRectangleClassName13} />
                  <Rectangle className={rectangleRectangleClassName14} />
                  <Rectangle className={rectangleRectangleClassName15} />
                  <Rectangle className={rectangleRectangleClassName16} />
                  <Rectangle className={rectangleRectangleClassName17} />
                  <Rectangle className={rectangleRectangleClassName18} />
                  <Rectangle className={rectangleRectangleClassName19} />
                  <Rectangle className={rectangleRectangleClassName20} />
                  <Rectangle className={rectangleRectangleClassName21} />
                  <Rectangle className={rectangleRectangleClassName22} />
                  <Rectangle className={rectangleRectangleClassName23} />
                  <Rectangle className={rectangleRectangleClassName24} />
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

HomeHealthMetrics.propTypes = {
  type: PropTypes.oneOf(["hydration", "heart-rate", "steps", "nutrition"]),
  solidHeartSolidHeart: PropTypes.string,
  imageContainer: PropTypes.string,
  text: PropTypes.string,
  solidAppleSubtract: PropTypes.string,
  text1: PropTypes.string,
  text2: PropTypes.string,
};
