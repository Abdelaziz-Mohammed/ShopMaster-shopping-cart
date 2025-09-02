import { useMemo, useState } from "react";
import { ProductsContext } from "./ProductsContext";
import productsData from "../data/products";

export default function ProductsProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(productsData.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    return productsData.filter((p) => {
      const matchesQuery = p.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        categoryFilter === "All" || p.category === categoryFilter;
      return matchesQuery && matchesCategory;
    });
  }, [searchQuery, categoryFilter]);

  return (
    <ProductsContext.Provider
      value={{
        products: productsData,
        filteredProducts: filtered,
        categories,
        searchQuery,
        setSearchQuery,
        categoryFilter,
        setCategoryFilter,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}
