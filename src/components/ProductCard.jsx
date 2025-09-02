import { useContext } from "react";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { FavoritesContext } from "../context/FavoritesContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);

  const fav = isFavorite(product.id);

  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <div className="h-48 flex items-center justify-center">
        <img
          src={product.imageURL}
          alt={product.title}
          className="max-h-full object-contain"
        />
      </div>
      <h3 className="font-semibold mt-3">{product.title}</h3>
      <p className="text-sm text-gray-500">
        {product.color} • {product.category}
      </p>
      <div className="mt-2 flex items-center justify-between">
        <div>
          <div className="text-lg font-bold">{product.salePrice} EGP</div>
          <div className="text-xs line-through text-gray-400">
            {product.price} EGP
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => addToCart(product)}
            className="px-3 py-2 rounded-md border flex items-center gap-2 hover:bg-gray-100 cursor-pointer"
          >
            <FaShoppingCart /> Add
          </button>
          <button
            onClick={() => toggleFavorite(product)}
            className="p-2 rounded-full border cursor-pointer"
          >
            {fav ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
