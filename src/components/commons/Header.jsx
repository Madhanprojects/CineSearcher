import { t } from "i18next";
import { Typography } from "neetoui";
import { NavLink } from "react-router-dom";

const Header = () => (
  <>
    <div className="m-6 flex flex-row items-center gap-10">
      <Typography style="h1">
        <span style={{ color: "blue", fontWeight: "bold" }}>
          {t("common.appName.cine")}
        </span>
        <span style={{ color: "black", fontWeight: "bold" }}>
          {t("common.appName.searcher")}
        </span>
      </Typography>
      <div className="flex flex-1 gap-5">
        <div>
          <NavLink
            exact
            activeClassName="text-blue-600"
            className="text-black"
            to="/"
          >
            <Typography component="span" style="body" weight="bold">
              {t("common.nav.home")}
            </Typography>
          </NavLink>
        </div>
        <div>
          <NavLink
            activeClassName="text-blue-600"
            className="text-black"
            to="/favourites"
          >
            <Typography component="span" style="body" weight="bold">
              {t("common.nav.favourites")}
            </Typography>
          </NavLink>
        </div>
      </div>
    </div>
    <hr className="m-3" />
  </>
);
export default Header;
