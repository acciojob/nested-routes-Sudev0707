import React from "react";
import { Link, Switch, Route } from "react-router-dom";
import Home from "./Home";
import Women from "./Women";

const Layout = () => {
  return (
    <div>
      <nav>
        <ul style={{ listStyle: "none", display: "flex", gap: "20px", padding: "10px", margin: 0 }}>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/women">Women</Link>
          </li>
        </ul>
      </nav>
      <hr />
      <main>
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/women" component={Women} />
        </Switch>
      </main>
    </div>
  );
};

export default Layout;