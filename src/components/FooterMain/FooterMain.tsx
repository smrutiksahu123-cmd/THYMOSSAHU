/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { Button } from "../Button";
import { ButtonIconFab } from "../ButtonIconFab";
import { LogoHorizontal } from "../LogoHorizontal";
import { Logomark } from "../Logomark";
import { MonotoneArrow } from "../MonotoneArrow";
import { OslerPillow } from "../OslerPillow";
import { SocialMediaIcons } from "../SocialMediaIcons";
import { SolidArrowRight } from "../SolidArrowRight";
import { SolidDownload } from "../SolidDownload";
import { SolidEmail } from "../SolidEmail";
import "./style.css";

interface Props {
  isMobile: boolean;
  style: "two" | "three" | "one";
  className: any;
  overlapGroupClassName: any;
  rowClassName: any;
  override: JSX.Element;
  ourMissionIsToClassName: any;
  text: string;
  rowClassNameOverride: any;
  divClassName: any;
  socialMediaIconsCompanyFacebook: string;
  buttonTypePrimarySizeXlClassName: any;
  button: JSX.Element;
  buttonTypePrimarySizeXlClassNameOverride: any;
  button1: JSX.Element;
}

export const FooterMain = ({
  isMobile,
  style,
  className,
  overlapGroupClassName,
  rowClassName,
  override = (
    <LogoHorizontal
      className="logo-horizontal-9"
      logomarkLogoPillowDivClassName="logo-horizontal-12"
      logomarkLogoPillowDivClassNameOverride="logo-horizontal-13"
      logomarkLogoPillowLogoPillowClassName="logo-horizontal-10"
      logomarkLogoPillowLogoPillowClassNameOverride="logo-horizontal-11"
      logomarkLogomarkClassName="logo-horizontal-14"
      osler="/static/img/osler.png"
      oslerClassName="logo-horizontal-15"
    />
  ),
  ourMissionIsToClassName,
  text = "Our mission is to revolutionize telehealth &amp; telemedicine industry with the power of personalized AI.",
  rowClassNameOverride,
  divClassName,
  socialMediaIconsCompanyFacebook = "/static/img/social-media-icons-2.png",
  buttonTypePrimarySizeXlClassName,
  button = (
    <SolidDownload
      className="instance-node-3"
      solidDownload="/static/img/monotone-arrow-right-sm.png"
    />
  ),
  buttonTypePrimarySizeXlClassNameOverride,
  button1 = (
    <SolidDownload
      className="instance-node-3"
      solidDownload="/static/img/monotone-arrow-right-sm.png"
    />
  ),
}: Props): JSX.Element => {
  return (
    <div
      className={`footer-main style-3-${style} is-mobile-15-${isMobile} ${className}`}
    >
      <div className={`overlap-group-3 ${overlapGroupClassName}`}>
        {style === "one" && !isMobile && (
          <>
            <Logomark
              className="logomark-instance"
              logoPillowLogoPillowClassName="logomark-2"
              logoPillowLogoPillowClassNameOverride="logomark-3"
              visible={false}
              visible1={false}
            />
            <div className={`row ${rowClassName}`}>
              {override}
              <p className={`our-mission-is-to ${ourMissionIsToClassName}`}>
                {text}
              </p>
            </div>

            <div className={`row-2 ${rowClassNameOverride}`}>
              <div className="component">
                <OslerPillow className="instance-node-2" size="md" />
                <div className="text-wrapper-9">Homepage</div>
              </div>

              <div className="homepage">About Us</div>

              <div className="homepage">Services</div>

              <div className="homepage">Platform</div>

              <div className="homepage">Contact Us</div>
            </div>

            <div className={`row-3 ${divClassName}`}>
              <div className="text-wrapper-10">PRIVACY POLICY</div>

              <OslerPillow className="osler-pillow-instance" size="xs" />
              <div className="text-wrapper-10">LEGAL</div>

              <OslerPillow className="osler-pillow-instance" size="xs" />
              <div className="text-wrapper-10">RESOURCES</div>

              <OslerPillow className="osler-pillow-instance" size="xs" />
              <div className="text-wrapper-10">TERMS &amp; CONDITIONS</div>
            </div>

            <div className="content-6">
              <div className="social-media-icons-wrapper">
                <SocialMediaIcons
                  company="instagram"
                  companyFacebookClassName="instance-node-3"
                  companyInstagram="/static/img/social-media-icons.png"
                />
              </div>

              <div className="social-media-icons-wrapper">
                <SocialMediaIcons
                  company="linkedin"
                  companyFacebookClassName="instance-node-3"
                  companyLinkedin="/static/img/social-media-icons-1.png"
                />
              </div>
            </div>

            <div className="content-7">
              <div className="social-media-icons-wrapper">
                <SocialMediaIcons
                  company="facebook"
                  companyFacebook={socialMediaIconsCompanyFacebook}
                  companyFacebookClassName="instance-node-3"
                />
              </div>

              <div className="social-media-icons-wrapper">
                <SocialMediaIcons
                  company="youtube"
                  companyFacebookClassName="instance-node-3"
                  companyYoutube="/static/img/social-media-icons-3.png"
                />
              </div>
            </div>

            <Button
              className={buttonTypePrimarySizeXlClassName}
              isDisabled={false}
              isIcon
              override={button}
              size="lg"
              text="Apple Store"
              type="primary"
            />
            <Button
              className={buttonTypePrimarySizeXlClassNameOverride}
              isDisabled={false}
              isIcon
              override={button1}
              size="lg"
              text="Google Play"
              type="primary"
            />
          </>
        )}

        {(style === "three" ||
          style === "two" ||
          (isMobile && style === "one")) && (
          <Logomark
            className={`${style === "one" ? "class-12" : "class-13"}`}
            logoPillowDivClassName={`${style === "one" ? "class-8" : "class-9"}`}
            logoPillowDivClassNameOverride={`${style === "one" ? "class-10" : "class-11"}`}
            logoPillowLogoPillowClassName={`${style === "one" ? "class-14" : "class-15"}`}
            logoPillowLogoPillowClassNameOverride={`${style === "one" ? "class-6" : "class-7"}`}
          />
        )}

        {((isMobile && style === "one") || (!isMobile && style === "two")) && (
          <>
            <div className="content-8">
              {style === "one" && (
                <>
                  <div className="frame-10">
                    <div className="frame-10">
                      <LogoHorizontal
                        className="logo-horizontal-2"
                        logomarkLogoPillowDivClassName="logo-horizontal-5"
                        logomarkLogoPillowDivClassNameOverride="logo-horizontal-6"
                        logomarkLogoPillowLogoPillowClassName="logo-horizontal-3"
                        logomarkLogoPillowLogoPillowClassNameOverride="logo-horizontal-4"
                        logomarkLogomarkClassName="logo-horizontal-7"
                        osler="/static/img/osler-1.png"
                        oslerClassName="logo-horizontal-8"
                      />
                      <p className="our-mission-is-to">{text}</p>
                    </div>
                  </div>

                  <div className="frame-11">
                    <div className="component">
                      <OslerPillow className="instance-node-2" size="sm" />
                      <div className="text-wrapper-11">Homepage</div>
                    </div>

                    <div className="text-wrapper-11">About Us</div>

                    <div className="text-wrapper-11">Services</div>

                    <div className="text-wrapper-11">Platform</div>

                    <div className="text-wrapper-11">Contact Us</div>
                  </div>

                  <div className="frame-12">
                    <div className="social-media-icons-wrapper">
                      <SocialMediaIcons
                        company="instagram"
                        companyFacebookClassName="social-media-icons"
                        companyInstagram="/static/img/social-media-icons-22.png"
                      />
                    </div>

                    <div className="social-media-icons-wrapper">
                      <SocialMediaIcons
                        company="facebook"
                        companyFacebook="/static/img/social-media-icons-4.png"
                        companyFacebookClassName="social-media-icons"
                      />
                    </div>

                    <div className="social-media-icons-wrapper">
                      <SocialMediaIcons
                        company="linkedin"
                        companyFacebookClassName="social-media-icons"
                        companyLinkedin="/static/img/social-media-icons-5.png"
                      />
                    </div>

                    <div className="social-media-icons-wrapper">
                      <SocialMediaIcons
                        company="youtube"
                        companyFacebookClassName="social-media-icons"
                        companyYoutube="/static/img/social-media-icons-6.png"
                      />
                    </div>
                  </div>

                  <div className="frame-13">
                    <div className="text-wrapper-10">PRIVACY POLICY</div>

                    <OslerPillow className="osler-pillow-instance" size="xs" />
                    <div className="text-wrapper-10">LEGAL</div>

                    <OslerPillow className="osler-pillow-instance" size="xs" />
                    <div className="text-wrapper-12">RESOURCES</div>

                    <OslerPillow className="osler-pillow-instance" size="xs" />
                    <div className="text-wrapper-12">
                      TERMS &amp; CONDITIONS
                    </div>
                  </div>
                </>
              )}

              {style === "two" && (
                <>
                  <div className="text-5">
                    <LogoHorizontal
                      className="logo-horizontal-9"
                      logomarkLogoPillowDivClassName="logo-horizontal-12"
                      logomarkLogoPillowDivClassNameOverride="logo-horizontal-13"
                      logomarkLogoPillowLogoPillowClassName="logo-horizontal-10"
                      logomarkLogoPillowLogoPillowClassNameOverride="logo-horizontal-11"
                      logomarkLogomarkClassName="logo-horizontal-14"
                      osler="/static/img/osler-2.png"
                      oslerClassName="logo-horizontal-15"
                    />
                    <p className="we-revolutionize-the">
                      We revolutionize the world of telehealth &amp;
                      telemedicine with the power of AI technology.
                    </p>
                  </div>

                  <div className="links">
                    <div className="frame-14">
                      <div className="text-wrapper-13">Main</div>

                      <div className="frame-15">
                        <div className="footer-links">
                          <div className="text-wrapper-14">Homepage</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">About Us</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Services</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Platform</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Contact Us</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">FAQ</div>
                        </div>
                      </div>
                    </div>

                    <div className="frame-14">
                      <div className="text-wrapper-13">Legal</div>

                      <div className="frame-15">
                        <div className="footer-links">
                          <div className="text-wrapper-14">Privacy Policy</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">
                            Terms &amp; Conditions
                          </div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">
                            Lawyer’s Corners
                          </div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">GDPR Compliance</div>
                        </div>
                      </div>
                    </div>

                    <div className="frame-14">
                      <div className="text-wrapper-13">Resrouces</div>

                      <div className="frame-15">
                        <div className="footer-links">
                          <div className="text-wrapper-14">Blog</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Videos</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Tutorials</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Whitepapers</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">News</div>
                        </div>
                      </div>
                    </div>

                    <div className="frame-14">
                      <div className="text-wrapper-13">Socials</div>

                      <div className="frame-16">
                        <SocialMediaIcons
                          company="facebook"
                          companyFacebook="/static/img/social-media-icons-7.png"
                          companyFacebookClassName="instance-node-3"
                        />
                        <SocialMediaIcons
                          company="youtube"
                          companyFacebookClassName="instance-node-3"
                          companyYoutube="/static/img/social-media-icons-8.png"
                        />
                        <SocialMediaIcons
                          company="instagram"
                          companyFacebookClassName="instance-node-3"
                          companyInstagram="/static/img/social-media-icons-23.png"
                        />
                        <SocialMediaIcons
                          company="linkedin"
                          companyFacebookClassName="instance-node-3"
                          companyLinkedin="/static/img/social-media-icons-9.png"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="buttons">
              {style === "one" && (
                <>
                  <Button
                    className="button-primary-icon"
                    isDisabled={false}
                    isIcon
                    override={
                      <SolidDownload
                        className="instance-node-3"
                        solidDownload="/static/img/monotone-arrow-right-sm-2.png"
                      />
                    }
                    size="lg"
                    text="Google Play"
                    type="primary"
                  />
                  <Button
                    className="button-primary-icon"
                    isDisabled={false}
                    isIcon
                    override={
                      <SolidDownload
                        className="instance-node-3"
                        solidDownload="/static/img/monotone-arrow-right-sm-2.png"
                      />
                    }
                    size="lg"
                    text="Apple Store"
                    type="primary"
                  />
                </>
              )}

              {style === "two" && (
                <>
                  <ButtonIconFab
                    className="button-icon-FAB-5"
                    override={
                      <SolidEmail
                        className="solid-34-email"
                        solidEmail="/static/img/solid-arrow-right-sm.png"
                      />
                    }
                    size="lg"
                    style="primary"
                  />
                  <ButtonIconFab
                    className="instance-node-2"
                    size="lg"
                    style="primary"
                  />
                  <ButtonIconFab
                    className="button-icon-FAB-5"
                    size="lg"
                    style="primary"
                  />
                </>
              )}
            </div>
          </>
        )}

        {(style === "three" || (isMobile && style === "two")) && (
          <div className="content-9">
            <div className="content-10">
              {style === "two" && (
                <>
                  <div className="frame-17">
                    <LogoHorizontal
                      className="logo-horizontal-9"
                      logomarkLogoPillowDivClassName="logo-horizontal-12"
                      logomarkLogoPillowDivClassNameOverride="logo-horizontal-13"
                      logomarkLogoPillowLogoPillowClassName="logo-horizontal-10"
                      logomarkLogoPillowLogoPillowClassNameOverride="logo-horizontal-11"
                      logomarkLogomarkClassName="logo-horizontal-14"
                      osler="/static/img/osler-2.png"
                      oslerClassName="logo-horizontal-15"
                    />
                    <p className="p">
                      We revolutionize the world of telehealth &amp;
                      telemedicine with the power of AI technology.
                    </p>
                  </div>

                  <div className="frame-18">
                    <div className="frame-19">
                      <div className="text-wrapper-13">Main</div>

                      <div className="frame-20">
                        <div className="footer-links">
                          <div className="text-wrapper-14">Homepage</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">About Us</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Services</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Platform</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Contact Us</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">FAQ</div>
                        </div>
                      </div>
                    </div>

                    <div className="frame-19">
                      <div className="text-wrapper-13">Legal</div>

                      <div className="frame-20">
                        <div className="footer-links">
                          <div className="text-wrapper-14">Privacy Policy</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">
                            Terms &amp; Conditions
                          </div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">
                            Lawyer’s Corners
                          </div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">GDPR Compliance</div>
                        </div>
                      </div>
                    </div>

                    <div className="frame-19">
                      <div className="text-wrapper-13">Resources</div>

                      <div className="frame-20">
                        <div className="footer-links">
                          <div className="text-wrapper-14">Blog</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Videos</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Tutorials</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">Whitepapers</div>
                        </div>

                        <div className="footer-links">
                          <div className="text-wrapper-14">News</div>
                        </div>
                      </div>
                    </div>

                    <div className="frame-19">
                      <div className="text-wrapper-13">Socials</div>

                      <div className="frame-21">
                        <SocialMediaIcons
                          company="facebook"
                          companyFacebook="/static/img/social-media-icons-10.png"
                          companyFacebookClassName="social-media-icons"
                        />
                        <SocialMediaIcons
                          company="youtube"
                          companyFacebookClassName="social-media-icons"
                          companyYoutube="/static/img/social-media-icons-11.png"
                        />
                        <SocialMediaIcons
                          company="instagram"
                          companyFacebookClassName="social-media-icons"
                          companyInstagram="/static/img/social-media-icons-24.png"
                        />
                        <SocialMediaIcons
                          company="linkedin"
                          companyFacebookClassName="social-media-icons"
                          companyLinkedin="/static/img/social-media-icons-12.png"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {style === "three" && (
                <>
                  <LogoHorizontal
                    className="logo-horizontal-9"
                    logomarkLogoPillowDivClassName="logo-horizontal-12"
                    logomarkLogoPillowDivClassNameOverride="logo-horizontal-13"
                    logomarkLogoPillowLogoPillowClassName="logo-horizontal-10"
                    logomarkLogoPillowLogoPillowClassNameOverride="logo-horizontal-11"
                    logomarkLogomarkClassName="logo-horizontal-14"
                    osler={isMobile ? "/static/img/osler-5.png" : "/static/img/osler-2.png"}
                    oslerClassName="logo-horizontal-15"
                  />
                  <div className="frame-22">
                    {!isMobile && (
                      <>
                        <div className="social-media-icons-wrapper">
                          <SocialMediaIcons
                            company="facebook"
                            companyFacebook="/static/img/social-media-icons-2.png"
                            companyFacebookClassName="instance-node-3"
                          />
                        </div>

                        <div className="social-media-icons-wrapper">
                          <SocialMediaIcons
                            company="youtube"
                            companyFacebookClassName="instance-node-3"
                            companyYoutube="/static/img/social-media-icons-3.png"
                          />
                        </div>

                        <div className="social-media-icons-wrapper">
                          <SocialMediaIcons
                            company="instagram"
                            companyFacebookClassName="instance-node-3"
                            companyInstagram="/static/img/social-media-icons.png"
                          />
                        </div>

                        <div className="social-media-icons-wrapper">
                          <SocialMediaIcons
                            company="linkedin"
                            companyFacebookClassName="instance-node-3"
                            companyLinkedin="/static/img/social-media-icons-1.png"
                          />
                        </div>
                      </>
                    )}

                    {isMobile && (
                      <>
                        <div className="frame-23">
                          <p className="we-revolutionize">
                            We revolutionize telehealth &amp; telemedicine with
                            the power of AI.
                          </p>

                          <Button
                            className="button-instance"
                            isDisabled={false}
                            isIcon
                            override={
                              <MonotoneArrow
                                className="instance-node-3"
                                monotoneArrow="/static/img/monotone-arrow-right-sm-4.png"
                              />
                            }
                            size="lg"
                            text="Contact Us"
                            type="primary"
                          />
                        </div>

                        <div className="frame-24">
                          <div className="input-text">
                            <div className="content-11">
                              <div className="text-6">
                                <img
                                  className="monotone-email"
                                  alt="Monotone email"
                                  src="/static/img/monotone-email-1.png"
                                />

                                <div className="text-7">
                                  Subscribe to newsletter..
                                </div>
                              </div>
                            </div>
                          </div>

                          <ButtonIconFab
                            className="instance-node-2"
                            override={
                              <SolidArrowRight
                                className="solid-04-arrow-right-sm-instance"
                                solidArrowRight="/static/img/solid-arrow-right-sm-5.png"
                              />
                            }
                            size="md"
                            style="primary"
                          />
                        </div>

                        <div className="frame-25">
                          <div className="frame-12">
                            <div className="frame-26">
                              <div className="text-wrapper-15">Main</div>

                              <div className="frame-27">
                                <div className="homepage-2">
                                  <div className="text-wrapper-16">
                                    Homepage
                                  </div>
                                </div>

                                <div className="homepage-2">
                                  <div className="text-wrapper-16">
                                    Platform
                                  </div>
                                </div>

                                <div className="homepage-2">
                                  <div className="text-wrapper-16">
                                    Services
                                  </div>
                                </div>

                                <div className="homepage-2">
                                  <div className="text-wrapper-16">
                                    About Us
                                  </div>
                                </div>

                                <div className="homepage-2">
                                  <div className="text-wrapper-16">
                                    Contact Us
                                  </div>
                                </div>

                                <div className="homepage-2">
                                  <div className="text-wrapper-16">FAQ</div>
                                </div>
                              </div>
                            </div>

                            <div className="frame-28">
                              <div className="text-wrapper-17">Features</div>

                              <div className="frame-20">
                                <div className="homepage-2">
                                  <div className="text-wrapper-16">
                                    AI Telehealth
                                  </div>
                                </div>

                                <div className="homepage-2">
                                  <div className="text-wrapper-16">
                                    AI Telemedicine
                                  </div>
                                </div>

                                <div className="homepage-2">
                                  <div className="text-wrapper-16">
                                    Med Management
                                  </div>
                                </div>

                                <div className="homepage-2">
                                  <div className="text-wrapper-16">
                                    AI Chatbot
                                  </div>
                                </div>

                                <div className="homepage-2">
                                  <div className="text-wrapper-16">
                                    Intuitive EHR
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="frame-29">
                            <div className="text-wrapper-17">Resources</div>

                            <div className="frame-20">
                              <div className="homepage-2">
                                <div className="text-wrapper-16">Legal</div>
                              </div>

                              <div className="homepage-2">
                                <div className="text-wrapper-16">
                                  Privacy Policy
                                </div>
                              </div>

                              <div className="homepage-2">
                                <div className="text-wrapper-16">
                                  Terms &amp; Conditions
                                </div>
                              </div>

                              <div className="homepage-2">
                                <div className="text-wrapper-16">
                                  Lawyer’s Corners
                                </div>
                              </div>

                              <div className="homepage-2">
                                <div className="text-wrapper-16">
                                  GDPR Compliance
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="links-2">
              {style === "two" && (
                <>
                  <ButtonIconFab
                    className="button-icon-FAB-6"
                    size="lg"
                    style="primary"
                  />
                  <ButtonIconFab
                    className="button-icon-FAB-7"
                    override={
                      <SolidEmail
                        className="solid-34-email"
                        solidEmail="/static/img/solid-arrow-right-sm-1.png"
                      />
                    }
                    size="lg"
                    style="primary"
                  />
                  <ButtonIconFab
                    className="button-icon-FAB-8"
                    size="lg"
                    style="primary"
                  />
                </>
              )}

              {!isMobile && (
                <>
                  <div className="frame-30">
                    <p className="we-revolutionize-2">
                      We revolutionize telehealth &amp; telemedicine with the
                      power of AI.
                    </p>

                    <Button
                      className="button-primary-icon-2"
                      isDisabled={false}
                      isIcon
                      override={
                        <SolidDownload
                          className="instance-node-3"
                          solidDownload="/static/img/monotone-arrow-right-sm.png"
                        />
                      }
                      size="xl"
                      text="Download App"
                      type="primary"
                    />
                  </div>

                  <div className="frame-31">
                    <div className="input-text">
                      <div className="content-11">
                        <div className="text-6">
                          <img
                            className="monotone-email"
                            alt="Monotone email"
                            src="/static/img/monotone-email.png"
                          />

                          <div className="text-7">
                            Subscribe to newsletter..
                          </div>
                        </div>
                      </div>
                    </div>

                    <ButtonIconFab
                      className="button-icon-FAB-5"
                      override={
                        <SolidArrowRight
                          className="solid-04-arrow-right-sm-instance"
                          solidArrowRight="/static/img/solid-arrow-right-sm-4.png"
                        />
                      }
                      size="md"
                      style="primary"
                    />
                  </div>

                  <div className="links-3">
                    <div className="frame-32">
                      <div className="text-wrapper-17">Main</div>

                      <div className="frame-20">
                        <div className="homepage-2">
                          <div className="text-wrapper-16">Homepage</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">Platform</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">Services</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">About Us</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">Contact Us</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">FAQ</div>
                        </div>
                      </div>
                    </div>

                    <div className="frame-32">
                      <div className="text-wrapper-17">Features</div>

                      <div className="frame-20">
                        <div className="homepage-2">
                          <div className="text-wrapper-16">AI Telehealth</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">AI Telemedicine</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">Med Management</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">AI Chatbot</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">Intuitive EHR</div>
                        </div>
                      </div>
                    </div>

                    <div className="frame-32">
                      <div className="text-wrapper-17">Resources</div>

                      <div className="frame-20">
                        <div className="homepage-2">
                          <div className="text-wrapper-16">Legal</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">Privacy Policy</div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">
                            Terms &amp; Conditions
                          </div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">
                            Lawyer’s Corners
                          </div>
                        </div>

                        <div className="homepage-2">
                          <div className="text-wrapper-16">GDPR Compliance</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {style === "three" && isMobile && (
                <>
                  <div className="social-media-icons-wrapper">
                    <SocialMediaIcons
                      company="facebook"
                      companyFacebook="/static/img/social-media-icons-16.png"
                      companyFacebookClassName="social-media-icons"
                    />
                  </div>

                  <div className="social-media-icons-wrapper">
                    <SocialMediaIcons
                      company="youtube"
                      companyFacebookClassName="social-media-icons"
                      companyYoutube="/static/img/social-media-icons-17.png"
                    />
                  </div>

                  <div className="social-media-icons-wrapper">
                    <SocialMediaIcons
                      company="instagram"
                      companyFacebookClassName="social-media-icons"
                      companyInstagram="/static/img/social-media-icons-26.png"
                    />
                  </div>

                  <div className="social-media-icons-wrapper">
                    <SocialMediaIcons
                      company="linkedin"
                      companyFacebookClassName="social-media-icons"
                      companyLinkedin="/static/img/social-media-icons-18.png"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

FooterMain.propTypes = {
  isMobile: PropTypes.bool,
  style: PropTypes.oneOf(["two", "three", "one"]),
  text: PropTypes.string,
  socialMediaIconsCompanyFacebook: PropTypes.string,
};
