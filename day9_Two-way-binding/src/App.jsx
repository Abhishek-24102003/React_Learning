import React, { useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  return (
    <div>
      <form
        onSubmit={(ev) => {
          ev.preventDefault();
          console.log("Form Submitted by: ", name);
          setName((name)=>"");
          
        }}
      >
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(ev) => {
            setName(ev.target.value);
          }}
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;
