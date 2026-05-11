import React, { useState } from "react";

const FormAction = () => {
  const handleAction = (formData) => {
    console.log(formData.get("email"));
    console.log(formData.get("Password"));
  };
  return (
    <div>
      <form action={handleAction}>
        <input type="email" name="email" id="" placeholder="Email" />
        <br />
        <input type="password" name="Password" placeholder="Password" id="" />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default FormAction;
