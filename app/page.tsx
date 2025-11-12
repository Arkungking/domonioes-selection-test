"use client";

import { useState } from "react";

const Dominoes = () => {
  type Domino = [number, number];
  const data: Domino[] = [
    [6, 1],
    [4, 3],
    [5, 1],
    [3, 4],
    [1, 1],
    [6, 6],
    [1, 2],
    [5, 2],
  ];

  const [dominoes, setDominoes] = useState<Domino[]>([...data]);
  const [removeValue, setRemoveValue] = useState<string>("");
  const doubleNumbers = data.filter(([a, b]) => a === b).length;

  const sortAsc = () => {
    const result = [...dominoes].sort((a, b) => a[0] + b[1] - (b[0] + b[1]));
    setDominoes(result);
  };

  const sortDesc = () => {
    const result = [...dominoes].sort((a, b) => b[0] - a[0] || b[1] - a[1]);
    setDominoes(result);
  };

  const flipUpsideDown = () => setDominoes(dominoes.map(([a, b]) => [b, a]));

  const removeDuplicates = () => {
    const unique: Domino[] = [];
    dominoes.forEach((d) => {
      const rev = [d[1], d[0]];

      const str = JSON.stringify(d);
      const revStr = JSON.stringify(rev);

      if (
        !unique.some((u) => {
          const uStr = JSON.stringify(u);
          return uStr === str || uStr === revStr;
        })
      ) {
        unique.push(d);
      }
    });
    setDominoes(unique);
  };

  const reset = () => setDominoes(data);

  const removeByInput = () => {
    if (removeValue === "") {
      return;
    }
    const target = Number(removeValue);
    if (isNaN(target)) {
    alert("Please input number");
    return;
  }
    const result = data.filter((d) => {
      const total = d[0] + d[1];
      const totalRev = d[1] + d[0];
      return total !== target && totalRev !== target;
    });
    setDominoes(result);
  };

  return (
    <div className="container mx-auto items-center">
      <div className="flex flex-col justify-center items-center h-screen">
        <h1 className="text-3xl">Dominoes</h1>

        <div className="border p-3 w-100 mb-2 rounded-md">
          <p>Source:</p>
          <br />
          {data.map((arr, i) => (
            <div key={i}>[{arr.join(", ")}]</div>
          ))}
        </div>
        <div className="border p-3 w-100 mb-5 rounded-md">
          <p>Double Numberes:</p>
          <br />
          {doubleNumbers}
        </div>

        <div>
          <div className="grid grid-cols-7 mb-5 justify-center gap-2">
            {dominoes.map(([top, bot], i) => (
              <div
                key={i}
                className="w-15 h-26 bg-foreground text-background rounded-xl flex flex-col"
              >
                <div className="flex-1 flex items-center justify-center border-b-3 text-2xl">
                  {top}
                </div>

                <div className="flex-1 flex items-center justify-center text-2xl">
                  {bot}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-3 mb-5">
            <button
              className="border rounded-md p-2 cursor-pointer hover:bg-red-600"
              onClick={sortAsc}
            >
              Sort {"(ASC)"}
            </button>
            <button
              className="border rounded-md p-2 cursor-pointer hover:bg-red-600"
              onClick={sortDesc}
            >
              Sort {"(DSC)"}
            </button>
            <button
              className="border rounded-md p-2 cursor-pointer hover:bg-red-600"
              onClick={flipUpsideDown}
            >
              Flip
            </button>
            <button
              className="border rounded-md p-2 cursor-pointer hover:bg-red-600"
              onClick={removeDuplicates}
            >
              Remove Dup
            </button>
            <button
              className="border rounded-md p-2 cursor-pointer hover:bg-red-600"
              onClick={reset}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            className="rounded-md bg-gray-700 text-white w-90 p-2"
            placeholder="Input Number"
            value={removeValue}
            onChange={(e) => setRemoveValue(e.target.value)}
          />
          <button
            type="button"
            className="border rounded-md p-2 cursor-pointer hover:bg-red-600"
            onClick={removeByInput}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};
export default Dominoes;
