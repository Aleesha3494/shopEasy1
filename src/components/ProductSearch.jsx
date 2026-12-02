import { useState } from "react";

function ProductSearch() {
    const [search, setSearch] = useState("");

    const products = [
        { id: 1, name: "HP Laptop", price: 55000 },
        { id: 2, name: "Samsung Mobile", price: 25000 },
        { id: 3, name: "Dell Laptop", price: 60000 },
        { id: 4, name: "Sony Headphones", price: 3000 },
        { id: 5, name: "Apple iPhone", price: 70000 }
    ];

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())

    )
    return (
        <>
        <h2> Search Products </h2>
           <input type = "text"
           placeholder="search products.. "
           value = {search}
           onChange={(e)=>setSearch(e.target.value)}/>
           {
               filteredProducts.map((product) =>(
                <p key ={product.id}>
                    {product.name} - ${product.price}
                </p>
               ))
           }
        </>
    )

}

export default ProductSearch;