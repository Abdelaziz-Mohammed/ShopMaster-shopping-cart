import { useContext } from "react";
import { ProductsContext } from "./../context/ProductsContext";

function SearchBar() {
  const { searchQuery, setSearchQuery } = useContext(ProductsContext);

  return (
    <>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search by name.."
        className="w-full border rounded px-3 py-2 focus:ring focus:outline-none"
      />
    </>
  );
}

export default SearchBar;
