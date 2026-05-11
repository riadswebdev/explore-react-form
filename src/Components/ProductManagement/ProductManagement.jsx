import React, { createContext, useState } from "react";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";

export const balanceContext = createContext(0);

const ProductManagement = () => {
  const [product, setProduct] = useState([]);
  const [balance, setBalance] = useState(5000);

  const handleProduct = (newProduct) => {
    const newProducts = [...product, newProduct];
    setProduct(newProducts);
    console.log(product);
  };

  return (
    <div>
      <balanceContext.Provider value={[balance, setBalance]}>
        <ProductForm handleProduct={handleProduct}></ProductForm>
        <ProductTable balance={balance} product={product}></ProductTable>
      </balanceContext.Provider>
    </div>
  );
};

export default ProductManagement;
