import React, { useState } from "react";

const ControledField = () => {
  const [password, setPassword] = useState("");
  const [error,setError]=useState('')
  
  const handleSubmitForm = (e) => {
    e.preventDefault();
    console.log("submitted");
  };
  const handleOnChange = (e) => {
    console.log(e.target.value);
    setPassword(e.target.value);
    if (password.length < 8) {
      setError('password must be 8 character ')
    } else {
      setError("");
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmitForm}>
        <input type="email" name="email" placeholder="Email" />
        <br />
        <input
          type="password"
          onChange={handleOnChange}
          defaultValue={password}
          name="password"
          placeholder="password"
          id=""
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
      <p><small>{error}</small></p>
    </div>
  );
};

export default ControledField;
