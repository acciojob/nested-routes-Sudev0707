import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Layout from "./Layout";
import './../styles/App.css';

const App = () => {
  return (
    <Router>
      <div>
        <Switch>
          <Route path="/" component={Layout} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;