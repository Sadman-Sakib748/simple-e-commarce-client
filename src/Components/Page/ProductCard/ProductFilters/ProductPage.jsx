import React, { useState } from "react";
import ProductFilters from "./ProductFilters";
import ProductGrid from "./ProductGrid";


const ProductPage = () => {
    const [filters, setFilters] = useState({
        search: "",
        category: "All Categories",
        priceRange: [0, 500],
        inStockOnly: false,
        sortBy: "name",
    });

    return (
        <div className="container mx-auto p-4 space-y-6">
            <h1 className="text-3xl font-bold text-center mb-6">Shop Our Products</h1>
            <div className="flex flex-col lg:flex-row gap-6">
                <div className="lg:w-1/4">
                    <ProductFilters filters={filters} setFilters={setFilters} />
                </div>
                <div className="lg:w-3/4">
                    <ProductGrid filters={filters} />
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
