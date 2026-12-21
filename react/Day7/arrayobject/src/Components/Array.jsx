import { useState } from "react";

const Array = () => {

  const [fruits, setFruits] = useState([
    "Apple", "Mango", "Banana"
  ]);

  // Add Fruit
  const addFruit = () => {
    setFruits((p) => [...p, "Orange"]);
  };

  // Update Fruit
  const updateFruit = (index) => {
    setFruits((p) =>
      p.map((e, i) => i === index ? "Grapes" : e)
    );
  };

  // Delete Fruit
  const deleteFruit = (index) => {
    setFruits((p) =>
      p.filter((e, i) => i !== index)
    );
  };

  return (
    <div>
      <h1>Fruit Management</h1>

      <button onClick={addFruit}>Add Fruit</button>

      <h3>Total Fruits: {fruits.length}</h3>

      {fruits.map((e, i) => (
        <div key={i}>
          <p>{e}</p>

          <button onClick={() => updateFruit(i)}>Update</button>
          <button onClick={() => deleteFruit(i)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Array;