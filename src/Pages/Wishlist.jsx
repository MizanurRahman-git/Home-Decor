import React, { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [sort, setSort] = useState("none");

  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("Wishlist"));

    if (savedList) setWishlist(savedList);
  }, []);



  if(!wishlist.length) return <h1 className="font-bold text-3xl text-center">No Data Available</h1>



  const handleSort = (() => {
    if (sort === "price-asc") {
      return [...wishlist].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      return [...wishlist].sort((a, b) => b.price - a.price);
    } else {
      return wishlist;
    }
  })();

  const handleRemove = (id) => {
    const savedList = JSON.parse(localStorage.getItem("Wishlist"));

    const afterRemove = savedList.filter((p) => p.id !== id);

    setWishlist(afterRemove);

    localStorage.setItem("Wishlist", JSON.stringify(afterRemove));
  };



  const totalsByCategory = {};
  wishlist.forEach(product => {
    const category = product.category 

    totalsByCategory[category] = (totalsByCategory[category] || 0) + product.price
  })

  const chartData = Object.keys(totalsByCategory).map(category => ({
    category,
    total: totalsByCategory[category]
  }))


  return (
    <div>
      <div className="flex justify-between items-center py-4">
        <h1 className="text-3xl font-semibold">
          Wishlist{" "}
          <span className="text-sm text-gray-500">
            ({handleSort.length}) Products Found.
          </span>
        </h1>

        <label className="form-control w-full max-w-xs">
          <select
            className="select select-bordered"
            defaultValue={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="none">Sort By Price</option>
            <option value="price-asc">Low - High</option>
            <option value="price-desc">High - Low</option>
          </select>
        </label>
      </div>
      <div>
        {handleSort.map((w,i) => (
          <div key={i} className="flex justify-between items-center my-5 gap-4">
            <figure className="h-55 w-50">
              <img
                className="w-full rounded-xl object-cover"
                src={w.image}
                alt="Furniture"
              />
            </figure>
            <div className="flex justify-between items-center px-7 border-2 rounded-2xl border-gray-200 w-290 h-40">
              <div className="space-y-2">
                <h2 className="font-bold text-2xl">{w.name}</h2>
                <p className="font-semibold">Category: {w.category}</p>
              </div>

              <div className="flex justify-center items-center gap-10">
                <p className="font-medium text-xl">Price: {w.price}/- Tk</p>
                <button
                  onClick={() => handleRemove(w.id)}
                  className="btn btn-outline"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-xl">Wishlist Summary</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="total"
                fill="#8884d8"
                activeBar={<Rectangle fill="pink" stroke="blue" />}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
