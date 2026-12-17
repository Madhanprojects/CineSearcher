import { SearchBar } from "components/SearchBar";
import { BrowserRouter, Route, Switch } from "react-router-dom";

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route component={SearchBar} path="/" />
    </Switch>
  </BrowserRouter>
);

export default App;
