import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartPage() {
  const { items, changeQty, removeFromCart, total, clearCart } =
    useContext(CartContext);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {items.length === 0 ? (
        <div>Your cart is empty.</div>
      ) : (
        <>
          <div className="space-y-4">
            {items.map((i) => (
              <div
                key={i.product.id}
                className="flex sm:items-center flex-col sm:flex-row gap-4 bg-white p-3 rounded shadow"
              >
                <div className="flex items-center gap-4 sm:flex-1">
                  <img
                    src={i.product.imageURL}
                    alt={i.product.title}
                    className="w-20 h-20 object-contain"
                  />
                  <div className="flex-1">
                    <div className="font-semibold">{i.product.title}</div>
                    <div className="text-sm text-gray-500">
                      Price: {i.product.salePrice} EGP
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <input
                    type="number"
                    min="1"
                    value={i.qty}
                    onChange={(e) =>
                      changeQty(i.product.id, Number(e.target.value))
                    }
                    className="w-16 border rounded px-2 py-1 flex-1 sm:flex-none"
                  />
                  <button
                    onClick={() => removeFromCart(i.product.id)}
                    className="px-3 py-1 border rounded cursor-pointer hover:bg-red-600/95 
                    hover:border-0 hover:text-white transition flex-1 sm:flex-none"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="text-lg font-bold">
              Total: {total.toFixed(2)} EGP
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => clearCart()}
                className="px-4 py-2 border rounded cursor-pointer"
              >
                Clear
              </button>
              <button
                onClick={() => {
                  alert("Checkout placeholder — implement payment later");
                  clearCart();
                }}
                className="px-4 py-2 bg-green-600 text-white rounded cursor-pointer"
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
