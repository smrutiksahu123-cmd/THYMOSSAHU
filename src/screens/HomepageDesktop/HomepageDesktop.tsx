import React from "react";
import { Button } from "../../components/Button";
import { FooterMain } from "../../components/FooterMain";
import { Group } from "../../components/Group";
import { HomeHealthMetrics } from "../../components/HomeHealthMetrics";
import { HomeOurServices } from "../../components/HomeOurServices";
import { HomepageBenefits } from "../../components/HomepageBenefits";
import { Monotone } from "../../components/Monotone";
import { MonotoneCalendar } from "../../components/MonotoneCalendar";
import { MonotoneChart } from "../../components/MonotoneChart";
import { MonotoneChevron } from "../../components/MonotoneChevron";
import { MonotoneUser } from "../../components/MonotoneUser";
import { PlatformStatistics } from "../../components/PlatformStatistics";
import { Screen } from "../../components/Screen";
import { SolidArrowRight } from "../../components/SolidArrowRight";
import { SolidBrowser } from "../../components/SolidBrowser";
import { SolidCheck } from "../../components/SolidCheck";
import { SolidCurrency } from "../../components/SolidCurrency";
import { SolidDownload } from "../../components/SolidDownload";
import { SolidDrug } from "../../components/SolidDrug";
import { SolidEmail } from "../../components/SolidEmail";
import { SolidFolderPlus } from "../../components/SolidFolderPlus";
import { SolidHeartbeat } from "../../components/SolidHeartbeat";
import { SolidLightBulb } from "../../components/SolidLightBulb";
import { SolidMenu } from "../../components/SolidMenu";
import { SolidMobile } from "../../components/SolidMobile";
import { SolidMobileWrapper } from "../../components/SolidMobileWrapper";
import { SolidRobot } from "../../components/SolidRobot";
import { SolidRotate } from "../../components/SolidRotate";
import { SolidShieldPlus } from "../../components/SolidShieldPlus";
import { SolidStethoscope } from "../../components/SolidStethoscope";
import { SolidUserPlus } from "../../components/SolidUserPlus";
import { TagMaster } from "../../components/TagMaster";
import { ThymosWhite } from "../../components/ThymosWhite";
import { TopNavNewBlack } from "../../components/TopNavNewBlack";
import "./style.css";

export const HomepageDesktop = (): JSX.Element => {
    // Function to scroll down
    const handleScroll = () => {
      window.scrollBy({
        top: 600, // Scrolls down by 500px
        behavior: "smooth",
      });
    };
    
    return (
    <div className="homepage-desktop">
      <div className="homepage-desktop-wrapper">
        <div className="div-4">
          <div className="hero-section">
            <div className="overlap-2">
              <img className="BG" alt="Bg" src="/static/img/bg.png" />

              <Group
                className="group-1"
                overlapGroupClassName="group-instance"
              />
              <TopNavNewBlack
                buttonIconFab={
                  <SolidMenu
                    className="design-component-instance-node"
                    solidMenu="/static/img/solid-arrow-right-sm-85.png"
                  />
                }
                className="top-nav-new-black-instance"
                isMobile={false}
                override={
                  <SolidEmail
                    className="design-component-instance-node"
                    solidEmail="/static/img/solid-arrow-right-sm.png"
                  />
                }
                style="one"
              />
              <div className="text-8">
                <div className="frame-33">
                  <div className="frame-wrapper">
                    <div className="where-AI-meets-wrapper">
                      <div className="where-AI-meets">
                        Reversing Autoimmunity, Together
                      </div>
                    </div>
                  </div>

                  <p className="we-re-pioneering-the">
                    Our data-driven, whole-person approach treats the root cause
                    of autoimmune disorders and optimizes your emotional,
                    mental, and physical well-being.
                  </p>
                </div>

                <div className="frame-34">
                  <div className="frame-35">
                    <MonotoneUser
                      className="design-component-instance-node-2"
                      monotoneUser="/static/img/monotone-user.png"
                    />
                    <div className="text-wrapper-18">TRUSTED BY 1K+</div>
                  </div>

                  <div className="frame-35">
                    <Monotone
                      className="design-component-instance-node-2"
                      monotone="/static/img/monotone-processor.png"
                    />
                    <div className="text-wrapper-18">AI HEALTH TECHNOLOGY</div>
                  </div>
                </div>

                <Button
                  className="button-primary-icon-3"
                  isDisabled={false}
                  isIcon
                  override={
                    <SolidDownload
                      className="design-component-instance-node-2"
                      solidDownload="/static/img/monotone-arrow-right-sm.png"
                    />
                  }
                  size="xl"
                  text="Download The App"
                  type="primary"
                />
              </div>

              <div className="frame-36">
                <HomeHealthMetrics
                  className="home-health-metrics-card"
                  imageContainer="/static/img/frame.png"
                  solidHeartSolidHeart="/static/img/monotone-chevron-left-3.png"
                  type="heart-rate"
                />
                <HomeHealthMetrics
                  className="home-health-metrics-31"
                  divClassName="home-health-metrics-instance"
                  divClassName1="home-health-metrics-2"
                  divClassNameOverride="home-health-metrics-instance"
                  infoClassName="home-health-metrics-card-instance"
                  rectangleDivClassName="home-health-metrics-5"
                  rectangleDivClassNameOverride="home-health-metrics-6"
                  rectangleRectangleClassName="home-health-metrics-3"
                  rectangleRectangleClassName1="home-health-metrics-7"
                  rectangleRectangleClassName10="home-health-metrics-16"
                  rectangleRectangleClassName11="home-health-metrics-17"
                  rectangleRectangleClassName12="home-health-metrics-18"
                  rectangleRectangleClassName13="home-health-metrics-19"
                  rectangleRectangleClassName14="home-health-metrics-20"
                  rectangleRectangleClassName15="home-health-metrics-21"
                  rectangleRectangleClassName16="home-health-metrics-22"
                  rectangleRectangleClassName17="home-health-metrics-23"
                  rectangleRectangleClassName18="home-health-metrics-24"
                  rectangleRectangleClassName19="home-health-metrics-25"
                  rectangleRectangleClassName2="home-health-metrics-8"
                  rectangleRectangleClassName20="home-health-metrics-26"
                  rectangleRectangleClassName21="home-health-metrics-27"
                  rectangleRectangleClassName22="home-health-metrics-28"
                  rectangleRectangleClassName23="home-health-metrics-29"
                  rectangleRectangleClassName24="home-health-metrics-30"
                  rectangleRectangleClassName3="home-health-metrics-9"
                  rectangleRectangleClassName4="home-health-metrics-10"
                  rectangleRectangleClassName5="home-health-metrics-11"
                  rectangleRectangleClassName6="home-health-metrics-12"
                  rectangleRectangleClassName7="home-health-metrics-13"
                  rectangleRectangleClassName8="home-health-metrics-14"
                  rectangleRectangleClassName9="home-health-metrics-15"
                  rectangleRectangleClassNameOverride="home-health-metrics-4"
                  solidAppleSubtract="/static/img/subtract-2.png"
                  text="Nutrition Stats"
                  text1="1848"
                  text2="cal."
                  type="nutrition"
                />
              </div>
            </div>

            <div className="frame-37">
              <div className="frame-35">
                <MonotoneChevron
                  className="monotone-18-chevron-double-down-sm"
                  monotoneChevron="/static/img/monotone-chevron-double-down-sm.png"
                />
                <div className="scroll-down" onClick={handleScroll}>SCROLL DOWN</div>
              </div>
            </div>
          </div>

          <div className="container-wrapper">
            <div className="container">
              <TagMaster
                className="tag-master-instance"
                pricingClassName="design-component-instance-node-3"
                size="lg"
                style="outlined"
                text="Our Mission"
                type="text-only"
              />
              <div className="main">
                <div className="col-wrapper">
                  <div className="col">
                    <p className="whether-you-re-a">
                      To bring affordable, high-quality, autoimmune disease care
                      to all.
                    </p>
                  </div>
                </div>

                <div className="testimonials">
                  <div className="overlap-group-4">
                    <p className="text-9">
                      We make autoimmune care affordable and accessible to all
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container-wrapper">
            <div className="content-wrapper">
              <div className="content-12">
                <div className="text-wrapper-19">Our Statistics</div>

                <div className="col-2">
                  <div className="frame-38">
                    <div className="content-13">
                      <div className="element-3">150+</div>

                      <div className="frame-39">
                        <SolidHeartbeat
                          className="design-component-instance-node-2"
                          solidHeartbeat="/static/img/solid-heartbeat-2.png"
                        />
                        <div className="diagnosis-accuracy-2">
                          Autoimmune diseases treated
                        </div>
                      </div>
                    </div>
                  </div>

                  <PlatformStatistics
                    className="platform-statistics-card"
                    isMobile={false}
                    override={
                      <SolidDrug
                        className="design-component-instance-node-2"
                        solidDrug="/static/img/solid-drug-container.png"
                      />
                    }
                    text="1.4"
                    text1="M"
                    text2="Prescription Filled"
                  />
                  <PlatformStatistics
                    className="platform-statistics-card"
                    isMobile={false}
                    override={
                      <SolidStethoscope
                        className="design-component-instance-node-2"
                        solidStethoscope="/static/img/solid-stethoscope.png"
                      />
                    }
                    text="200"
                    text1="K"
                    text2="Doctors Connected"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="container-wrapper">
            <div className="container-2">
              <div className="content-14">
                <div className="row-4">
                  <div className="text-wrapper-20">Our Services</div>
                </div>

                <div className="div-5">
                  <HomeOurServices
                    className="home-our-services-card"
                    isMobile={false}
                    text="Compassionate Whole-Person Care"
                    text1="We provide comprehensive, holistic healthcare and drive outcomes efficiently and effectively"
                  />
                  <HomeOurServices
                    buttonIconFabClassName="home-our-services-instance"
                    className="home-our-services-card"
                    isMobile={false}
                    override={
                      <SolidUserPlus
                        className="solid-arrow-right-sm-3"
                        solidUserPlus="/static/img/solid-arrow-right-sm-25.png"
                      />
                    }
                    text="Personalized Treatment"
                    text1="Treatment is customized to each person’s unique mental, emotional, and physical profile"
                    text2="02"
                  />
                  <HomeOurServices
                    buttonIconFabClassName="home-our-services-card-instance"
                    className="home-our-services-card"
                    isMobile={false}
                    override={
                      <SolidFolderPlus
                        className="solid-arrow-right-sm-3"
                        solidFolderPlus="/static/img/solid-arrow-right-sm-27.png"
                      />
                    }
                    text="Regular Check-Ins with Our Virtual Care Team"
                    text1="1-on-1 visits with our clinicians to help improve your healthspan and lifespan"
                    text2="03"
                  />
                  <HomeOurServices
                    buttonIconFabClassName="frame-40"
                    className="home-our-services-card"
                    isMobile={false}
                    override={
                      <SolidRobot
                        className="solid-arrow-right-sm-3"
                        solidRobot="/static/img/solid-arrow-right-sm-29.png"
                      />
                    }
                    text="24x7 AI Support"
                    text1="Our AI-powered platform tracks your data to support your ongoing health needs"
                    text2="04"
                  />
                </div>

                <Button
                  className="design-component-instance-node-4"
                  isDisabled={false}
                  isIcon
                  override={
                    <SolidArrowRight
                      className="design-component-instance-node-2"
                      solidArrowRight="/static/img/solid-arrow-right-sm-3.png"
                    />
                  }
                  size="xl"
                  text="See All Services"
                  type="primary"
                />
              </div>
            </div>
          </div>

          <div className="features-section">
            <div className="container-3">
              <div className="text-wrapper-21">Our Core Features</div>

              <div className="row-5">
                <div className="frame-41">
                  <TagMaster
                    className="tag-master-2"
                    size="lg"
                    style="subtle"
                    text="Feature #3"
                    type="text-only"
                  />
                  <div className="frame-42">
                    <div className="frame-43">
                      <div className="text-wrapper-22">
                        Comprehensive Diagnosis
                      </div>

                      <p className="text-wrapper-23">
                        Our scientifically validated platform employs
                        state-of-the-art algorithms to assist clinicians with
                        making diagnoses.
                      </p>
                    </div>

                    <div className="frame-44">
                      <div className="frame-45">
                        <p className="div-6">
                          <span className="text-wrapper-24">60</span>

                          <span className="text-wrapper-25">%</span>
                        </p>

                        <div className="text-wrapper-26">More Efficient</div>
                      </div>

                      <div className="frame-45">
                        <p className="div-6">
                          <span className="text-wrapper-24">154.8</span>

                          <span className="text-wrapper-25">M</span>
                        </p>

                        <div className="text-wrapper-26">Patients Saved</div>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="button-primary-icon-3"
                    isDisabled={false}
                    isIcon
                    override={
                      <SolidDownload
                        className="design-component-instance-node-2"
                        solidDownload="/static/img/monotone-arrow-right-sm.png"
                      />
                    }
                    size="xl"
                    text="Download The App"
                    type="primary"
                  />
                </div>

                <div className="logo-pillow-2">
                  <div className="group-5">
                    <div className="mock-up-2">
                      <div className="overlap-group-5">
                        <img
                          className="frame-46"
                          alt="Frame"
                          src="/static/img/frame-2.png"
                        />

                        <Screen
                          className="screen-instance"
                          screen="/static/img/screen-3.png"
                        />
                      </div>

                      <img
                        className="dynamic-island-2"
                        alt="Dyn island"
                        src="/static/img/dynamic-island-1.png"
                      />
                    </div>

                    <div className="overlap-wrapper">
                      <div className="overlap-3">
                        <img
                          className="frame-47"
                          alt="Frame"
                          src="/static/img/frame-3.png"
                        />

                        <Screen
                          className="screen-2"
                          screen="/static/img/screen-4.png"
                        />
                        <img
                          className="dynamic-island-3"
                          alt="Dyn2 island"
                          src="/static/img/dynamic-island-2.png"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row-6">
                <div className="frame-41">
                  <TagMaster
                    className="tag-master-2"
                    size="lg"
                    style="subtle"
                    text="Feature #1"
                    type="text-only"
                  />
                  <div className="frame-42">
                    <div className="frame-43">
                      <div className="text-wrapper-22">
                        Easy Patient Onboarding
                      </div>
                    </div>

                    <div className="frame-48">
                      <div className="frame-35">
                        <SolidCheck
                          className="design-component-instance-node-2"
                          solidCheck="/static/img/solid-check-square.png"
                        />
                        <p className="text-wrapper-27">
                          Simple User Experience to schedule visits and blood
                          draws
                        </p>
                      </div>

                      <div className="frame-35">
                        <SolidCheck
                          className="design-component-instance-node-2"
                          solidCheck="/static/img/solid-check-square.png"
                        />
                        <div className="text-wrapper-27">
                          Well-organized trends data
                        </div>
                      </div>

                      <div className="frame-35">
                        <SolidCheck
                          className="design-component-instance-node-2"
                          solidCheck="/static/img/solid-check-square.png"
                        />
                        <div className="text-wrapper-27">
                          EHR / EMR Integrations
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="button-primary-icon-3"
                    isDisabled={false}
                    isIcon
                    override={
                      <MonotoneCalendar
                        className="design-component-instance-node-2"
                        monotoneCalendar="/static/img/solid-arrow-right-sm-43.png"
                      />
                    }
                    size="xl"
                    text="Register Now"
                    type="primary"
                  />
                </div>
              </div>

              <div className="row-7">
                <div className="logo-pillow-3">
                  <div className="telehealth-patient">
                    <img
                      className="image"
                      alt="Image"
                      src="/static/img/image-3-1.png"
                    />
                  </div>
                </div>

                <div className="frame-41">
                  <TagMaster
                    className="tag-master-2"
                    size="lg"
                    style="subtle"
                    text="Feature #2"
                    type="text-only"
                  />
                  <div className="frame-42">
                    <div className="frame-43">
                      <div className="text-wrapper-22">
                        Intuitive Clinical Appointments
                      </div>

                      <p className="text-wrapper-23">
                        With Thymos, patients can schedule virtual care
                        consultations with qualified healthcare providers. All
                        providers are well versed in deeply understanding and
                        caring for patients suffering with Autoimmune
                        conditions.
                      </p>
                    </div>
                  </div>

                  <Button
                    className="button-primary-icon-5"
                    isDisabled={false}
                    isIcon
                    override={
                      <SolidMobile
                        className="design-component-instance-node-2"
                        solidMobile="/static/img/solid-arrow-right-sm-32.png"
                      />
                    }
                    size="xl"
                    text="Schedule Today"
                    textClassName="button-primary-icon-4"
                    type="primary"
                  />
                </div>
              </div>

              <div className="group-wrapper">
                <div className="overlap-group-wrapper">
                  <div className="overlap-group-6">
                    <img
                      className="onboarding"
                      alt="Onboarding"
                      src="/static/img/onboarding.png"
                    />

                    <img
                      className="onboarding-2"
                      alt="Onboarding"
                      src="/static/img/onboarding-1.png"
                    />

                    <img
                      className="onboarding-3"
                      alt="Onboarding"
                      src="/static/img/onboarding-2.png"
                    />
                  </div>
                </div>
              </div>

              <div className="row-8">
                <div className="logo-pillow-3">
                  <div className="image-wrapper">
                    <div className="image-2">
                      <div className="vector-wrapper">
                        <img
                          className="vector"
                          alt="Vector"
                          src="/static/img/vector-1.png"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="frame-41">
                  <TagMaster
                    className="tag-master-2"
                    size="lg"
                    style="subtle"
                    text="Feature #4"
                    type="text-only"
                  />
                  <div className="frame-42">
                    <div className="frame-43">
                      <div className="text-wrapper-22">
                        Personalized Treatment
                      </div>

                      <p className="text-wrapper-23">
                        We combine cutting-edge science and clinical expertise
                        to address the root cause of your ailments and deliver
                        personalized solutions.
                      </p>
                    </div>
                  </div>

                  <Button
                    className="button-primary-icon-3"
                    isDisabled={false}
                    isIcon
                    override={
                      <MonotoneChart
                        className="design-component-instance-node-2"
                        monotoneChart="/static/img/solid-arrow-right-sm-42.png"
                      />
                    }
                    size="xl"
                    text="See Our Data"
                    type="primary"
                  />
                </div>
              </div>

              <div className="row-9">
                <div className="frame-41">
                  <TagMaster
                    className="tag-master-2"
                    size="lg"
                    style="subtle"
                    text="Feature #5"
                    type="text-only"
                  />
                  <div className="frame-42">
                    <div className="frame-43">
                      <p className="text-wrapper-22">24 x 7 AI Support</p>

                      <p className="text-wrapper-23">
                        Ongoing data tracking helps us answer your questions and
                        improve your healthspan and lifespan.
                      </p>
                    </div>

                    <div className="frame-44">
                      <div className="frame-45">
                        <p className="div-6">
                          <span className="text-wrapper-24">120</span>

                          <span className="text-wrapper-25">%</span>
                        </p>

                        <div className="text-wrapper-26">More Efficient</div>
                      </div>

                      <div className="frame-45">
                        <p className="div-6">
                          <span className="text-wrapper-24">154.8</span>

                          <span className="text-wrapper-25">M</span>
                        </p>

                        <div className="text-wrapper-26">Patients Saved</div>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="button-primary-icon-3"
                    isDisabled={false}
                    isIcon
                    override={
                      <SolidDownload
                        className="design-component-instance-node-2"
                        solidDownload="/static/img/monotone-arrow-right-sm.png"
                      />
                    }
                    size="xl"
                    text="Download The App"
                    type="primary"
                  />
                </div>

                <div className="logo-pillow-2">
                  <div className="overlap-4">
                    <div className="group-6">
                      <div className="img-wrapper">
                        <img
                          className="image-3"
                          alt="Image"
                          src="/static/img/image-1.png"
                        />
                      </div>
                    </div>

                    <img
                      className="dynamic-island-4"
                      alt="Dyn3 island"
                      src="/static/img/dynamic-island-3.png"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="benefits-section">
            <div className="container-4">
              <div className="content-15">
                <div className="main-2">
                  <TagMaster
                    className="tag-master-instance"
                    pricingClassName="design-component-instance-node-3"
                    size="lg"
                    style="outlined"
                    text="Our Benefits"
                    type="text-only"
                  />
                  <div className="why-choose-osler-AI">Why Choose Thymos?</div>
                </div>

                <div className="div-5">
                  <div className="frame-49">
                    <HomepageBenefits
                      buttonIconFab={
                        <SolidLightBulb
                          className="solid-arrow-right-sm-4"
                          solidLightBulb="/static/img/solid-arrow-right-sm-8.png"
                        />
                      }
                      className="homepage-benefits-card"
                      isMobile={false}
                      text="Root Cause Medicine Focus"
                      text1="We merge scientific research with clinical expertise to be the leading experts in diagnosing, treating, and reversing autoimmune disorders."
                    />
                    <HomepageBenefits
                      buttonIconFab={
                        <SolidMobileWrapper
                          className="solid-arrow-right-sm-4"
                          solidMobile="/static/img/solid-arrow-right-sm-35.png"
                        />
                      }
                      buttonIconFabSizeStyleClassName="homepage-benefits-instance"
                      className="homepage-benefits-card"
                      isMobile={false}
                      text="Convenient &amp; Accessible"
                      text1="Our clinicians are readily available to address your urgent and ongoing health needs. Your data and care plan is at your fingertips."
                    />
                    <HomepageBenefits
                      buttonIconFab={
                        <SolidBrowser
                          className="solid-arrow-right-sm-4"
                          solidBrowser="/static/img/solid-arrow-right-sm-36.png"
                        />
                      }
                      buttonIconFabSizeStyleClassName="homepage-benefits-card-instance"
                      className="homepage-benefits-card"
                      isMobile={false}
                      text="Personalized Healthcare"
                      text1="We use precision, personalized, and whole-person medicine to customize your care, full transparency in clinical decision-making, and drive outcomes."
                    />
                  </div>

                  <div className="frame-50">
                    <HomepageBenefits
                      buttonIconFab={
                        <SolidCurrency
                          className="solid-arrow-right-sm-4"
                          solidCurrency="/static/img/solid-arrow-right-sm-37.png"
                        />
                      }
                      buttonIconFabSizeStyleClassName="homepage-benefits-2"
                      className="homepage-benefits-card"
                      isMobile={false}
                      text="Efficient and Affordable"
                      text1="Our optimal workflow reduces medical costs, enabling us to deliver affordable, high-quality care to all."
                    />
                    <HomepageBenefits
                      buttonIconFab={
                        <SolidShieldPlus
                          className="solid-arrow-right-sm-4"
                          solidShieldPlus="/static/img/solid-arrow-right-sm-38.png"
                        />
                      }
                      buttonIconFabSizeStyleClassName="homepage-benefits-3"
                      className="homepage-benefits-card"
                      isMobile={false}
                      text="Secure and Confidential"
                      text1="We prioritize your privacy. Your health data is stored and transmitted securely."
                    />
                    <HomepageBenefits
                      buttonIconFab={
                        <SolidRotate
                          className="solid-arrow-right-sm-4"
                          solidRotate="/static/img/solid-arrow-right-sm-39.png"
                        />
                      }
                      buttonIconFabSizeStyleClassName="homepage-benefits-4"
                      className="homepage-benefits-card"
                      isMobile={false}
                      text="AI with Human in Loop"
                      text1="Thymos gets the best outcomes by using AI to drive efficiency and effectiveness while enabling clinicians to deliver safe and compassionate care."
                    />
                  </div>
                </div>

                <Button
                  className="button-primary-icon-3"
                  isDisabled={false}
                  isIcon
                  override={
                    <SolidArrowRight
                      className="design-component-instance-node-2"
                      solidArrowRight="/static/img/solid-arrow-right-sm-40.png"
                    />
                  }
                  size="xl"
                  text="See All Benefits"
                  type="primary"
                />
              </div>
            </div>
          </div>

          <div className="CTA-section">
            <div className="container-5">
              <div className="content-16">
                <div className="image-4">
                  <div className="group-7">
                    <div className="overlap-5">
                      <div className="iphone-space-silver">
                        <div className="overlap-group-7">
                          <img
                            className="body"
                            alt="Body"
                            src="/static/img/body.png"
                          />

                          <img
                            className="screen-3"
                            alt="Screen"
                            src="/static/img/screen-5.png"
                          />
                        </div>
                      </div>

                      <div className="iphone-space-silver-2">
                        <div className="overlap-6">
                          <img
                            className="body-2"
                            alt="Body"
                            src="/static/img/body-1.png"
                          />

                          <img
                            className="screen-4"
                            alt="Screen"
                            src="/static/img/screen-6.png"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-10">
                  <div className="text-11">
                    <TagMaster
                      className="design-component-instance-node-4"
                      size="lg"
                      style="outlined"
                      text="Sign Up Here!"
                      type="text-only"
                    />
                    <div className="div-5">
                      <div className="book-a-free">
                        Book Your Consultation Today!
                      </div>

                      <p className="are-you-ready-to">
                        Contact us now! We can help put you on the right path to
                        autoimmune disease reversal.
                      </p>
                    </div>

                    <Button
                      className="button-primary-icon-3"
                      isDisabled={false}
                      isIcon
                      override={
                        <SolidDownload
                          className="design-component-instance-node-2"
                          solidDownload="/static/img/monotone-arrow-right-sm.png"
                        />
                      }
                      size="xl"
                      text="Download The App"
                      type="primary"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <FooterMain
            button={
              <SolidDownload
                className="design-component-instance-node-2"
                solidDownload="/static/img/monotone-arrow-right-sm.png"
              />
            }
            button1={
              <SolidDownload
                className="design-component-instance-node-2"
                solidDownload="/static/img/monotone-arrow-right-sm.png"
              />
            }
            buttonTypePrimarySizeXlClassName="footer-main-6"
            buttonTypePrimarySizeXlClassNameOverride="footer-main-7"
            className="footer-main-instance"
            divClassName="footer-main-5"
            isMobile={false}
            ourMissionIsToClassName="design-component-instance-node-3"
            overlapGroupClassName="footer-main-2"
            override={<ThymosWhite className="thymos-white-logomark-osler80" />}
            rowClassName="footer-main-3"
            rowClassNameOverride="footer-main-4"
            socialMediaIconsCompanyFacebook="/static/img/social-media-icons-20.png"
            style="one"
            text="Reversing Autoimmunity, Together."
          />
        </div>
      </div>
    </div>
  );
};
