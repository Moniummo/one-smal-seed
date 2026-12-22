import AnalyticsEvents from "../../components/site/AnalyticsEvents.js";
import SiteFooter from "../../components/site/SiteFooter.js";
import SiteHeader from "../../components/site/SiteHeader.js";
import SitePageTransition from "../../components/site/SitePageTransition.js";
import "../../components/bloom/bloom.css";

export default function SiteLayout({ children }) {
  return (
    <div className="bloom-site">
      <AnalyticsEvents />
      <a className="skip" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex="-1"><SitePageTransition>{children}</SitePageTransition></main>
      <SiteFooter />
    </div>
  );
}
