import React, { useContext, useState } from "react";
import { balanceContext } from "./ProductManagement";

const ProductForm = ({ handleProduct }) => {
  const [money, setMoney] = useContext(balanceContext);

  const [error, setError] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const PriceRaw = e.target.price.value.trim();
    const QuantityRaw = e.target.quantity.value.trim();
    const price = Number(PriceRaw);
    const quantity = Number(QuantityRaw);

    const totalCost = price * quantity;

    if (name.length === 0) {
      setError("Provide a Valid Name");
      return;
    }
    if (!/^[A-Za-z\s]+$/.test(name)) {
      setError("Name can only contain letters and spaces");
      return;
    }
    if (price <= 0) {
      setError("Enter a Valid Amount");
      return;
    }
    if (PriceRaw.length === 0 || isNaN(price)) {
      setError("Enter Valid Amount (Only Number)");
      return;
    }
    if (quantity <= 0) {
      setError("Minimum 1 Quantity");
      return;
    }
    if (QuantityRaw.length === 0 || isNaN(quantity)) {
      setError("Enter Quantity (Number Only)");
      return;
    }
    if (totalCost > money) {
      setError("Insufficient Balance");
      return;
    }

    setError("");

    const newProduct = {
      name,
      price,
      quantity,
    };
    setMoney(money - totalCost);

    handleProduct(newProduct);
    // e.target.reset();
  };

  return (
    <div className=" flex   justify-center">
      <form onSubmit={handleFormSubmit}>
        <input
          className="border rounded-lg mb-2 p-3"
          placeholder="Product Name"
          type="text"
          name="name"
        />
        <br />
        <input
          className="border rounded-lg mb-2 p-3"
          placeholder="Product price"
          type="text"
          name="price"
        />
        <br />
        <input
          className="border rounded-lg mb-2 p-3"
          placeholder="Product quantity"
          type="text"
          name="quantity"
        />
        <br />
        <input
          className="btn rounded-full mb-5"
          placeholder="Product Name"
          type="submit"
          value="Submit"
        />
        <p className="text-center text-red-300 ">
          <small className="text-center">{error}</small>
        </p>
      </form>
    </div>
  );
};

export default ProductForm;
