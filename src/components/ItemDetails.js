import React from "react";
import { useParams, useOutletContext } from "react-router-dom";

const ItemDetails = () => {
  const { itemId } = useParams();
  const { items } = useOutletContext();
  const item = items.find(i => i.id === parseInt(itemId));

  return (
    <div>
      <p><strong>Name:</strong> {item.name}</p>
    </div>
  );
};

export default ItemDetails;