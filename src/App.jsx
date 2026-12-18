import { MoviesList } from "components/MoviesList";
import { BrowserRouter, Route, Switch } from "react-router-dom";

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route component={MoviesList} path="/" />
    </Switch>
  </BrowserRouter>
);

export default App;
