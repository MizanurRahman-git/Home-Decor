import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Products from "../Pages/Products";
import Mainlayout from "../Layouts/Mainlayout";
import ErrorPage from "../Pages/ErrorPage";
import Wishlist from "../Pages/Wishlist";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        hydrateFallbackElement:<h3>Loading...</h3>,
        Component: Home,
        loader: () => fetch("./furnitureData.json")
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path:"/wishlist",
        element: <Wishlist/>
      }
    ],
  },
]);

export default router;
