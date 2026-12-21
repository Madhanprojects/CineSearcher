import { Favourites } from "components/Favourites";
import { MoviesList } from "components/MoviesList";
import { Route, Switch } from "react-router-dom";

const App = () => (
  <Switch>
    <Route exact component={MoviesList} path="/" />
    <Route exact component={Favourites} path="/favourites" />
  </Switch>
);

export default App;
