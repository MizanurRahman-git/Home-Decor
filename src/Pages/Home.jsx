import React from "react";
import { Link } from "react-router";
import ProductCard from "./ProductCard";
import useProducts from "../Hooks/useProducts";

const Home = () => {
  const { products, loading, error } = useProducts();
  const featuredProducts = products.slice(0, 3);
  return (
    <div>
      <div className="flex justify-between items-center py-4">
        <h1 className="text-3xl font-semibold">Featured Products</h1>
        <Link className="btn btn-outline" to="/products">
          See All Products
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-3 gap-5">
        {
         featuredProducts.map((info) => (<ProductCard key={info.id} info={info} />))
        }
      </div>
    </div>
  );
};

export default Home;
