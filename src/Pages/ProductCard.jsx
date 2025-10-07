import React from "react";
import { Link } from "react-router";

const ProductCard = ({info}) => {
    
    const {name, category, description, image, price, stock , id} = info;

  return (
    <div className="card bg-base-100 shadow-sm border-2 border-gray-300 hover:scale-103">
      <figure className="h-85">
        <img className="w-full object-cover"
          src={image}
          alt="Furniture"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>{description}</p>
        <p>Category: {category}</p>
        <p>Price: {price}/- Tk</p>
        <p>Stock: {stock ? "Available" : "Not Available"}</p>
        <div className="card-actions justify-end">
          <Link to={`/product/${id}`} className="btn btn-primary">View Details</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
