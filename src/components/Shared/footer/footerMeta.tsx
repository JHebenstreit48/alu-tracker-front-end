import { NavLink } from "react-router-dom";
import { getFooterLinkClass } from "@/utils/shared/footerLinks";

const YEAR = new Date().getFullYear();

export default function FooterMeta() {
  return (
    <div className="Footer__meta">
      <span className="Footer__fineprint">© {YEAR} Asphalt Legends Tracker</span>
      <span className="Footer__fineprint">Unofficial fan project</span>
      <span className="Footer__fineprint">Not affiliated with Gameloft</span>
      <span className="Footer__fineprint Footer__version">v{__APP_VERSION__}</span>

      {/* Phones only (hidden on tablets/desktop by footerMeta.scss) */}
      <span className="Footer__qr">
        <NavLink to="/qrcode" className={getFooterLinkClass}>
          Digital Card
        </NavLink>
      </span>
    </div>
  );
}