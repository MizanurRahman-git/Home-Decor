import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Products from "../Pages/Products";
import Mainlayout from "../Layouts/Mainlayout";
import ErrorPage from "../Pages/ErrorPage";
import Wishlist from "../Pages/Wishlist";
import ProductDeatails from "../Pages/ProductDeatails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        hydrateFallbackElement:<h3>Loading...</h3>,
        Component: Home
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path:"/wishlist",
        element: <Wishlist/>
      },
      {
        path: "/product/:id",
        Component: ProductDeatails
      }
    ],
  },
]);

export default router;
