import React from "react";

const App = () => {
  const formHandler = () => {
    console.log("Form Submitted");
  };
  return (
    <div>
      <form
        onSubmit={(ev) => {
          ev.preventDefault();
          formHandler();
        }}
      >
        <input type="text" placeholder="Enter name" />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;
