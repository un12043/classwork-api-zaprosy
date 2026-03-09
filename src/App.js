import React, { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {

  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
      });
  }, []);

  const addProduct = (e) => {
    e.preventDefault();

    const newProduct = {
      title: title,
      price: price
};

    fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newProduct)
    })
      .then(res => res.json())
      .then(data => {

        const productWithImage = {
          ...data,
          thumbnail: "https://i.dummyjson.com/data/products/1/thumbnail.jpg"
        };

        setProducts([productWithImage, ...products]);

        setTitle("");
        setPrice("");
      });
  };

  const deleteProduct = (id) => {

    fetch(`https://dummyjson.com/products/${id}`, {
      method: "DELETE"
    })
      .then(res => res.json())
      .then(() => {

        const newList = products.filter((product) => product.id !== id);
        setProducts(newList);

      });

  };

  return (
    <div className="container">

      <h1>Products</h1>

      <form onSubmit={addProduct} className="form">

        <input
          type="text"
          placeholder="Product title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}/>

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}/>

        <button>Add</button>

      </form>

      <div className="products">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onDelete={deleteProduct}/>
        ))}

      </div>

    </div>
  );
}

export default App;