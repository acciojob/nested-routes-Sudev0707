import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <nav>
        <ul style={{ gap: "20px", padding: "10px", margin: 0 }}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/women">Women</Link></li>
        </ul>
      </nav>
      <hr />
      <h2>Index</h2>
    </div>
  );
};

export default Home;