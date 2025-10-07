import React from "react";
import { useParams } from "react-router";
import useProducts from "../Hooks/useProducts";

const ProductDeatails = () => {
  const { id } = useParams();
  const { products, loading } = useProducts();

  const product = products.find((p) => String(p.id) === id);

  if (loading) return <p>Loading.....</p>;

  const { image, name, description, category, price, stock } = product;

  const handleWishlistBtn = () => {
    const existinglist = JSON.parse(localStorage.getItem("Wishlist"));

    let updatedList = [];

    if (existinglist) {
      const isDuplicate = existinglist.some((p) => p.id === product.id);

      if (isDuplicate) return alert("It is Already in Wishlist");

      updatedList = [...existinglist, product];
    } else {
      updatedList.push(product);
    }

    localStorage.setItem("Wishlist", JSON.stringify(updatedList));
  };

  return (
    <div className="flex justify-between items-center my-4 gap-4">
      <figure className="h-85 w-85">
        <img
          className="w-full rounded-xl object-cover"
          src={image}
          alt="Furniture"
        />
      </figure>
      <div className="card-body border-2 rounded-2xl border-gray-200">
        <h2 className="card-title">{name}</h2>
        <p>{description}</p>
        <p>Category: {category}</p>
        <p>Price: {price}/- Tk</p>
        <p>Stock: {stock ? "Available" : "Not Available"}</p>
        <div className="card-actions justify-end">
          <button onClick={handleWishlistBtn} className="btn btn-outline">
           Add Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDeatails;
