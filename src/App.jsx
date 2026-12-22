import PageNotFound from "components/commons/PageNotFound";
import { Favourites } from "components/Favourites";
import { Home } from "components/Home/Home";
import { Route, Switch } from "react-router-dom";
import routes from "routes";

const App = () => (
  <Switch>
    <Route exact component={Home} path={routes.root} />
    <Route exact component={Favourites} path={routes.favourites} />
    <Route exact component={PageNotFound} path="*" />
  </Switch>
);

export default App;
