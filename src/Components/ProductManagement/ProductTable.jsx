import React from "react";

const ProductTable = ({ product,balance}) => {
  console.log(product);
  return (
    <div className="w-full mx-auto flex flex-col justify-center mt-4 ">
      <p className="text-center ">Balance: {balance}</p>
      <h3>Product: {product.length}</h3>
      <table>
        <thead>
          <tr
            className=" p-5  
          "
          >
            <td>No.</td>
            <td>Name</td>
            <td>Price</td>
            <td>Quantity</td>
            <td>Action</td>
          </tr>
        </thead>
        <tbody>
          {product.map((prod, index) => (
            <tr className=" p-3 " key={index}>
              <td>{index + 1}</td>
              <td>{prod.name}</td>
              <td>{prod.price}</td>
              <td>{prod.quantity}</td>
              <td>
                <button className="cursor-pointer">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
