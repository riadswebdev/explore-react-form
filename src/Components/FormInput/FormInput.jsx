import React from 'react';

const FormInput = () => {

    const handleSubmitForm = (e) => {
      e.preventDefault();
      console.log("Submit Form Done", e.target.name.value);
      console.log("Submit Form Done", e.target.email.value);
    };
    return (
      <div className="">
        <form onSubmit={handleSubmitForm}>
          <input
            type="text"
            className="border p-2 rounded-xl"
            name="name"
            placeholder="Your Name"
            id=""
          />{" "}
          <br />
          <input
            className="border mt-3 p-2 rounded-xl"
            type="email"
            name="email"
            placeholder="Your Email"
            id=""
          />
          <br />
          <input type="submit" value="Submit" className="btn mt-3" />
        </form>
      </div>
    );
};

export default FormInput;