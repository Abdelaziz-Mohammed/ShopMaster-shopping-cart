import { useContext } from "react";
import { ProductsContext } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";
import SearchBar from "./../components/SearchBar";

function Home() {
  const { filteredProducts, categories, categoryFilter, setCategoryFilter } =
    useContext(ProductsContext);

  return (
    <div className="min-h-screen">
      <div className="mb-4 flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-3 py-1 rounded ${
              categoryFilter === cat ? "bg-blue-600 text-white" : "bg-gray-100"
            } cursor-pointer`}
          >
            {cat}
          </button>
        ))}
      </div>

      <SearchBar />

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Home;
