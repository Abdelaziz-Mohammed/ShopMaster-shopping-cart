import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaUser } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { count } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow fixed top-0 left-0 right-0">
      <div
        className="container mx-auto px-4 py-3 flex items-center justify-between gap-4
      flex-col sm:flex-row"
      >
        <div className="flex items-center gap-4">
          <NavLink to="/" className="text-xl font-bold">
            ShopMaster
          </NavLink>
        </div>

        <div className="flex items-center max-sm:w-full max-sm:justify-center gap-6">
          <NavLink to="/favorites" className="flex items-center gap-2">
            <FaHeart /> <span className="hidden sm:inline">Favorites</span>
          </NavLink>

          <NavLink to="/cart" className="relative flex items-center gap-2">
            <FaShoppingCart /> <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="absolute -top-1 -right-3 bg-red-500 text-white text-xs rounded-full px-2">
                {count}
              </span>
            )}
          </NavLink>

          {user ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <FaUser />
                <span className="hidden sm:inline">{user.name}</span>
              </div>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="text-sm px-3 py-1 border rounded cursor-pointer hover:bg-neutral-100 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink to="/login" className="px-3 py-1 border rounded">
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                Register
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
