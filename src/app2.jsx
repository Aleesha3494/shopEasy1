import React, { useMemo, useState } from "react";

function App2() {
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 3000 },
    { id: 4, name: "Keyboard", price: 1500 },
    { id: 5, name: "Monitor", price: 12000 }
  ];

  const [maxPrice, setMaxPrice] = useState(50000);
  const [count, setCount] = useState(0);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => product.price <= maxPrice);
  }, [maxPrice]);

  return (
    <div>
      <h1>Product Price Filter</h1>

      <label>Maximum Price: </label>

      <input
        type="number"
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
      />

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <h2>Products</h2>

      {filteredProducts.map((product) => (
        <div key={product.id}>
          <p>
            {product.name} - ₹{product.price}
          </p>
        </div>
      ))}
    </div>
  );
}

export default App2;

//retains the func bw the renders (usecallback)
