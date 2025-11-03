import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);

  const deleteNote = (ev) => {
    let id = ev.target.id;
    let copyTask = [...task];
    copyTask.splice(id, 1);
    setTask(copyTask);
  };
  return (
    <div className="h-screen bg-black text-white lg:flex gap-8">
      <form
        className="flex flex-col gap-8 items-start lg:w-1/2 text-xl  p-10"
        onSubmit={(ev) => {
          ev.preventDefault();
          setTitle("");
          setDetail("");
          const copyTask = [...task];
          copyTask.push({ title, detail });
          setTask(copyTask);
        }}
      >
        <h1 className="font-bold text-3xl mb-2">Add Notes</h1>

        <input
          value={title}
          className="border-2 px-10 py-2 w-full rounded outline-none"
          type="text"
          placeholder="Enter Title"
          onChange={(ev) => {
            setTitle(ev.target.value);
          }}
        />
        <textarea
          value={detail}
          className="border-2 px-10 py-2 w-full rounded outline-none h-40"
          name=""
          id=""
          placeholder="Enter Details..."
          onChange={(ev) => {
            setDetail(ev.target.value);
          }}
        ></textarea>
        <button className="border-2 px-10 py-2 w-full rounded outline-none bg-white text-black">
          Add Notes
        </button>
      </form>
      <div className=" lg:w-1/2  bg-gray-900 overflow-auto h-full p-10">
        <h1 className="font-bold text-3xl mb-2">Your Notes</h1>
        
        <div
          id="container"
          className="flex flex-wrap  mt-5 h-full content-start gap-4"
        >
          {task.map((elem, idx) => {
            return (
              <div
                key={idx}
                className="w-40 rounded-2xl bg-white overflow-hidden relative  px-3 py-1 min-h-40 flex flex-col justify-between"
              >
                <div>
                  <h3 className="  text-lg font-bold text-black leading-tight mb-2">
                    {elem.title} <hr />
                  </h3>
                  <p className="  text-sm  overflow-y-auto text-gray-500 ">
                    {elem.detail}
                  </p>
                </div>
                <button
                  id={idx}
                  className=" bg-red-400 bottom-1 left-1/3  active:scale-95 text-xs px-2 w-full rounded"
                  onClick={deleteNote}
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
