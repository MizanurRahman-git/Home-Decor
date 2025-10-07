import React, { useState } from "react";
import useProducts from "../Hooks/useProducts";
import ProductCard from "./ProductCard";
import { Link } from "react-router";

const Products = () => {
  const { products } = useProducts();
  const [search , setSearch] = useState('');

  const term = search.trim().toLocaleLowerCase();

  const searchProducts = term ? products.filter(product => product.name.toLocaleLowerCase().includes(term)) : products


  return (
    <div>
      <div className="flex justify-between items-center py-4">
        <h1 className="text-3xl font-semibold">
          All Products{" "}
          <span className="text-sm text-gray-500">
            ({searchProducts.length}) Products Found.
          </span>
        </h1>

        <label className="input">
          <input type="search" defaultValue={search} onChange={(e)=> setSearch(e.target.value)} placeholder="↻ Search" />
        </label>

      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-3 gap-5">
        {searchProducts.map((info) => (
          <ProductCard key={info.id} info={info} />
        ))}
      </div>
    </div>
  );
};

export default Products;
