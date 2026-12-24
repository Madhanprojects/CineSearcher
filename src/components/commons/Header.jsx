import { t } from "i18next";
import { Typography } from "neetoui";
import { NavLink, useLocation } from "react-router-dom";

export const Header = () => {
  const location = useLocation();

  return (
    <div className="sticky top-0 z-50 w-full bg-white">
      <div className="flex flex-row items-center gap-10 p-3">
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
              to={{
                pathname: "/",
                search: location.search,
              }}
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
              to={{
                pathname: "/favourites",
                search: location.search,
              }}
            >
              <Typography component="span" style="body" weight="bold">
                {t("common.nav.favourites")}
              </Typography>
            </NavLink>
          </div>
        </div>
      </div>
      <hr className="m-3" />
    </div>
  );
};
export default Header;
