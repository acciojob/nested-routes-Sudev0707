import React from "react";
import { Link, Switch, Route, useRouteMatch } from "react-router-dom";

const Women = () => {
  const { path, url } = useRouteMatch();
  
  const categories = ["Grooming", "Shirt", "Trousers", "Jewelry"];

  const CategoryDisplay = ({ match }) => {
    const { category } = match.params;
    return (
      <div style={{ marginTop: "20px" }}>
        <h3>{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
      </div>
    );
  };

  return (
    <div>
      <nav>
        <ul style={{ gap: "20px", padding: "10px", margin: 0 }}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/women">Women</Link></li>
        </ul>
      </nav>
      <hr />
      <h2>Women</h2>
      <ul>
        {categories.map((category, index) => (
          <li key={index}>
            <Link to={`${url}/${category.toLowerCase()}`}>{category}</Link>
          </li>
        ))}
      </ul>
      
      <Switch>
        <Route path={`${path}/:category`} component={CategoryDisplay} />
      </Switch>
    </div>
  );
};

export default Women;