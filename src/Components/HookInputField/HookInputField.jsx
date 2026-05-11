import React from "react";
import useInputField from "../../Hooks/useInputField";

const HookInputField = () => {
  const [name, nameOnChange] = useInputField("");
  const [email, emailOnChange] = useInputField("");
  const [password, passwordOnChange] = useInputField("");
  const handleOnSubmit = (e) => {
    e.preventDefault();
    console.log(name, email, password);
  };
  return (
    <div>
      <form onSubmit={handleOnSubmit}>
        <input
          onChange={nameOnChange}
          type="name"
          defaultValue={name}
          name="" required
          placeholder="name"
        />
        <br />
        <input
          type="email"
          defaultValue={email}
          onChange={emailOnChange}
          name=""
          placeholder="email" required
        />
        <br />
        <input
          type="password"
          name=""
          defaultValue={password}
          onChange={passwordOnChange}
          placeholder="password" required
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default HookInputField;
