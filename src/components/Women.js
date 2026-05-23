import React from "react";
import { Link, Switch, Route, useRouteMatch } from "react-router-dom";

const Women = () => {
  const { path, url } = useRouteMatch();
  
  const items = [
    { id: 1, name: "Dress"},
    { id: 2, name: "Jeans"},
    { id: 3, name: "Blouse"},
    { id: 4, name: "Skirt"},
    { id: 5, name: "Coat"}
  ];

  // ItemDetails component defined inside Women to have access to items
  const ItemDetails = () => {
    const { itemId } = useRouteMatch().params;
    const item = items.find(i => i.id === parseInt(itemId));

    if (!item) {
      return <div>Select an item to view details</div>;
    }

    return (
      <div>
        <p><strong>Name:</strong> {item.name}</p>
      </div>
    );
  };

  return (
    <div>
      <h2>Women's Collection</h2>
      <div style={{  }}>
        <div style={{ flex: 1 }}>
          <h3>Items</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items.map(item => (
              <li key={item.id} style={{ marginBottom: "10px" }}>
                <Link to={`${url}/${item.id}`}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        
        <div style={{ flex: 2 }}>
          <Switch>
            <Route path={`${path}/:itemId`}>
              <ItemDetails />
            </Route>
            <Route path={path}>
            </Route>
          </Switch>
        </div>
      </div>
    </div>
  );
};

export default Women;