import { MoveRight } from "lucide-react";
import React from "react";

const RightContentCard = (props) => {
  return (
    <div className="h-full w-80 rounded-4xl relative overflow-hidden shrink-0">
      <img className="h-full w-fit object-cover" src={props.img} alt="" />
      <div className=" h-full w-full absolute top-0 left-0 text-gray-50 text-xl p-10 flex flex-col justify-between">
        <h2 className=" bg-white flex justify-center items-center text-black h-5 w-5 rounded-[50%] p-4 ">
          {props.id}
        </h2>
        <div className="flex flex-col gap-5">
          <p className="p-2 shadow-2xl">{props.intro}</p>
          <div className=" flex  items-center justify-between gap-3 ">
            <button>{props.btnname}</button>
            <button className=" bg-white flex justify-center items-center p-1.5  text-black h-7 w-7 rounded-[50%]">
              <MoveRight size={25} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightContentCard;
