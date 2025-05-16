import React, { useEffect, useState } from "react";
import MenuBar from "../components/MenuBar";
import SearchBar from "../components/Searchbar";
import ProductCard from "../components/ProductCard";
import axios from "axios";
import { Paginator } from "primereact/paginator";


const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(10);
  const [currentPage, setCurrentPage] = useState([]);

  const getAllProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/products");
      setProducts(response.data);
    } catch (error) {
      console.error("error", error);
    }
  };

  const handleSearch = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/products?q=${searchQuery}`
      );
      setProducts(response.data);
    } catch (error) {
      console.error("Error", error);
    }
  };

  const onPageChange = (event) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  useEffect(() => {
    const sliced = products.slice(first, first + rows);
    setCurrentPage(sliced);
  }, [products, first, rows]);

  return (
    <>
      <MenuBar />
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
      />
      <div className="mx-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 sm:grid-cols-2 gap-4 mt-4">
          {currentPage.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              subTitle={product.subTitle}
              image={product.image}
              content={product.content}
              price={product.price}
            />
          ))}
        </div>
        <div className="m-4">
          <Paginator
            first={first}
            rows={rows}
            totalRecords={products.length}
            rowsPerPageOptions={[10, 20, 30]}
            onPageChange={onPageChange}
          />
        </div>
      </div>
    </>
  );
};

export default ProductPage;
