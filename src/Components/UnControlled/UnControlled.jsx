import React, { useRef } from "react";

const UnControlled = () => {
    const emailRef= useRef('')
    const passRef= useRef('')
  const handleOnSubmit = (e) => {
      e.preventDefault();
      const email = emailRef.current.value;
      const pass = passRef.current.value;
      
      console.log(email,pass)
  };
  return (
    <div>
      <form onSubmit={handleOnSubmit}>
        <input ref={emailRef} type="email" name="email" placeholder="email" required/>
        <br />
        <input ref={passRef} type="password" name="password" placeholder="password" />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default UnControlled;
