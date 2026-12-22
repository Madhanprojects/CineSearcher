import PageNotFound from "components/commons/PageNotFound";
import { Favourites } from "components/Favourites";
import { MoviesList } from "components/MoviesList";
import { Route, Switch } from "react-router-dom";

const App = () => (
  <Switch>
    <Route exact component={MoviesList} path="/" />
    <Route exact component={Favourites} path="/favourites" />
    <Route exact component={PageNotFound} path="*" />
  </Switch>
);

export default App;
