import React from "react";
import Lftext from "./lftext";
import Arrow from "./Arrow";
const LeftContent = () => {
  return (
    <div className="h-full w-1/3 px-5 py-10 flex flex-col justify-between">
          <Lftext />
          <Arrow />
    </div>
  );
};

export default LeftContent;
