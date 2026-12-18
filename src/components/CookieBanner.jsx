import React from "react";
import CookieConsent from "react-cookie-consent";
import { Link } from "react-router-dom";
import "../styles/cookieBanner.css";

// Informational notice only: the site sets no tracking, analytics or
// third-party cookies, so there is nothing to accept or reject.
const CookieBanner = () => {
  return (
    <CookieConsent
      disableStyles={true}
      cookieName="damajaConsent"
      buttonText="OK"
      containerClasses="cookie-banner"
      contentClasses="cookie-text"
      buttonClasses="cookie-ok"
      ariaAcceptLabel="Dismiss cookie notice"
    >
      This site only uses essential cookies. No tracking.{" "}
      <Link to="/privacy" className="cookie-link">Privacy</Link>
    </CookieConsent>
  );
};

export default CookieBanner;
