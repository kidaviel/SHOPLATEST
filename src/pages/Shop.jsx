import React from "react";
import { useContext, useState } from "react";
import { shopContext } from "../App";
import Button from "../components/Button";
import Card from "../components/Card";

const Shop = () => {
  const [quantity, setQuantity] = useState(0);

  const { shop } = useContext(shopContext);
  console.log("quantity from shopp pg", shop);
  return (
    <div className="grid grid-cols-3 gap-40 p-4">
      {shop.map((item) => (
        <Card key={item.id}>
          <img src={item.image} alt={item.title} className="w-auto h-1/2" />
          <p className="truncate p-4">{item.title}</p>

          <div className="flex items-center gap-2">
            <Button text="-" />
            {quantity}
            <Button text="+" />
          </div>
        </Card>
      ))}
    </div>
  );
};

export default Shop;
