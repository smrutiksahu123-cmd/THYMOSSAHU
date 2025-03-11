/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  company:
    | "twitch"
    | "facebook"
    | "telegram"
    | "twitter"
    | "behance"
    | "snapchat"
    | "microsoft"
    | "linkedin"
    | "github"
    | "pinterest"
    | "whatsapp"
    | "dribbble"
    | "npm"
    | "youtube"
    | "google"
    | "dev"
    | "apple"
    | "mastodon"
    | "letterboxd"
    | "messenger"
    | "kult"
    | "figma"
    | "tiktok"
    | "amazon"
    | "instagram"
    | "discord"
    | "gitlab"
    | "glassdoor";
  companyFacebookClassName: any;
  companyInstagram: string;
  companyLinkedin: string;
  companyFacebook: string;
  companyYoutube: string;
}

export const SocialMediaIcons = ({
  company,
  companyFacebookClassName,
  companyInstagram = "/static/img/company-instagram.png",
  companyLinkedin = "/static/img/company-linkedin.png",
  companyFacebook = "/static/img/company-facebook.png",
  companyYoutube = "/static/img/company-youtube.png",
}: Props): JSX.Element => {
  return (
    <>
      {(company === "behance" ||
        company === "dev" ||
        company === "discord" ||
        company === "dribbble" ||
        company === "facebook" ||
        company === "figma" ||
        company === "github" ||
        company === "gitlab" ||
        company === "glassdoor" ||
        company === "google" ||
        company === "instagram" ||
        company === "kult" ||
        company === "letterboxd" ||
        company === "linkedin" ||
        company === "mastodon" ||
        company === "messenger" ||
        company === "npm" ||
        company === "pinterest" ||
        company === "snapchat" ||
        company === "telegram" ||
        company === "tiktok" ||
        company === "twitch" ||
        company === "twitter" ||
        company === "whatsapp" ||
        company === "youtube") && (
        <img
          className={`social-media-icons company-facebook-2 ${companyFacebookClassName}`}
          alt="Company facebook"
          src={
            company === "youtube"
              ? companyYoutube
              : company === "instagram"
                ? companyInstagram
                : company === "linkedin"
                  ? companyLinkedin
                  : company === "twitch"
                    ? "/static/img/company-twitch.png"
                    : company === "mastodon"
                      ? "/static/img/company-mastodon.png"
                      : company === "dribbble"
                        ? "/static/img/company-dribbble.png"
                        : company === "twitter"
                          ? "/static/img/company-twitter.png"
                          : company === "messenger"
                            ? "/static/img/company-messenger.png"
                            : company === "figma"
                              ? "/static/img/company-figma.png"
                              : company === "github"
                                ? "/static/img/company-github.png"
                                : company === "whatsapp"
                                  ? "/static/img/company-whatsapp.png"
                                  : company === "npm"
                                    ? "/static/img/company-npm.png"
                                    : company === "pinterest"
                                      ? "/static/img/company-pinterest.png"
                                      : company === "google"
                                        ? "/static/img/company-google.png"
                                        : company === "gitlab"
                                          ? "/static/img/company-gitlab.png"
                                          : company === "snapchat"
                                            ? "/static/img/company-snapchat.png"
                                            : company === "glassdoor"
                                              ? "/static/img/company-glassdoor.png"
                                              : company === "behance"
                                                ? "/static/img/company-behance.png"
                                                : company === "telegram"
                                                  ? "/static/img/company-telegram.png"
                                                  : company === "kult"
                                                    ? "/static/img/company-kult.png"
                                                    : company === "dev"
                                                      ? "/static/img/company-dev.png"
                                                      : company === "discord"
                                                        ? "/static/img/company-discord.png"
                                                        : company === "tiktok"
                                                          ? "/static/img/company-tiktok.png"
                                                          : company ===
                                                              "letterboxd"
                                                            ? "/static/img/company-letterboxd.png"
                                                            : companyFacebook
          }
        />
      )}

      {["amazon", "apple", "microsoft"].includes(company) && (
        <div
          className={`social-media-icons company-amazon-2 ${company} ${companyFacebookClassName}`}
        >
          {company === "amazon" && (
            <div className="group-4">
              <img className="shape" alt="Shape" src="/static/img/shape.png" />

              <div className="overlap-group-2">
                <img className="path" alt="Path" src="/static/img/path.png" />

                <img className="path-2" alt="Path" src="/static/img/path-1.png" />
              </div>
            </div>
          )}

          {["apple", "microsoft"].includes(company) && (
            <img
              className="shape-2"
              alt="Shape"
              src={company === "apple" ? "/static/img/apple.png" : "/static/img/shape-1.png"}
            />
          )}
        </div>
      )}
    </>
  );
};

SocialMediaIcons.propTypes = {
  company: PropTypes.oneOf([
    "twitch",
    "facebook",
    "telegram",
    "twitter",
    "behance",
    "snapchat",
    "microsoft",
    "linkedin",
    "github",
    "pinterest",
    "whatsapp",
    "dribbble",
    "npm",
    "youtube",
    "google",
    "dev",
    "apple",
    "mastodon",
    "letterboxd",
    "messenger",
    "kult",
    "figma",
    "tiktok",
    "amazon",
    "instagram",
    "discord",
    "gitlab",
    "glassdoor",
  ]),
  companyInstagram: PropTypes.string,
  companyLinkedin: PropTypes.string,
  companyFacebook: PropTypes.string,
  companyYoutube: PropTypes.string,
};
