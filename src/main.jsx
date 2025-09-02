import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "react-router-dom";
import router from "./router/router.jsx";
import AuthProvider from "./context/AuthProvider";
import ProductsProvider from "./context/ProductsProvider";
import CartProvider from "./context/CartProvider";
import FavoritesProvider from "./context/FavoritesProvider";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <ProductsProvider>
      <CartProvider>
        <FavoritesProvider>
          <RouterProvider router={router}>
            <App />
          </RouterProvider>
        </FavoritesProvider>
      </CartProvider>
    </ProductsProvider>
  </AuthProvider>
);
