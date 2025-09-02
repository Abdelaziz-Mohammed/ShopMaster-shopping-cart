import { createBrowserRouter } from "react-router-dom";
import App from "./../App";
import Home from "./../pages/Home";
import CartPage from "./../pages/CartPage";
import FavoritesPage from "./../pages/FavoritesPage";
import Login from "./../auth/Login";
import Register from "./../auth/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      // pages routes
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
      {
        path: "/favorites",
        element: <FavoritesPage />,
      },
      // auth routes
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
]);

export default router;
