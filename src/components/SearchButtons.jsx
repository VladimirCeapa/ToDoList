import React from "react";

const SearchButtons = ({ todos, setAll, setDone, setUnDone }) => {
  const btnAll = () => {
    //
    setAll(true);
    setUnDone({ isUnDone: false });
    setDone({ isDone: false });
    console.log(todos);
  };
  const btnDone = () => {
    setAll(false);
    setUnDone({ isUnDone: false });
    setDone({
      isDone: true,
      arr: [...todos.filter((e) => e.completed == true)],
    });
  };
  const btnUnDone = () => {
    setAll(false);
    setDone({ isDone: false });
    setUnDone({
      isUnDone: true,
      arr: [...todos.filter((e) => e.completed == false)],
    });
  };

  return (
    <div className="searchButtons">
      <button className="btn all" onClick={() => btnAll()}>
        All
      </button>
      <button className="btn done" onClick={() => btnDone()}>
        Done
      </button>
      <button className="btn reset" onClick={() => btnUnDone()}>
        reset
      </button>
    </div>
  );
};

export default SearchButtons;
