import { Typography } from "neetoui";
import { Link } from "react-router-dom";

const Header = () => (
  <>
    <div className="m-6 flex items-center gap-10">
      <Typography style="h1">
        <span style={{ color: "blue", fontWeight: "bold" }}>Cine</span>
        <span style={{ color: "black", fontWeight: "bold" }}>Searcher</span>
      </Typography>
      <div className="flex gap-5">
        <div>
          <Link to="/">
            <Typography component="span" style="body" weight="bold">
              Home
            </Typography>
          </Link>
        </div>
        <div>
          <Link to="/favourites">
            <Typography component="span" style="body" weight="bold">
              Favourites
            </Typography>
          </Link>
        </div>
      </div>
    </div>
    <hr className="m-3" />
  </>
);
export default Header;
