import React, { use, useState } from 'react';
import ShowAvilable from './ShowAvilable';
import Selected from '../Selected/Selected';

const Available = ({ PlayerPromos, setCoine, coine }) => {
  const players = use(PlayerPromos);

  const [selectType, setSelectType] = useState("Available");
        const [seletePlayer, setSeletPlayer] = useState([]);


  return (
    <div className="max-w-300 mx-auto ">
      <div className="flex justify-between mt-4 mb-4 items-center">
        <div>
          {selectType === "Available" ? (
            <h1 className="font-bold text-2xl">Available Players</h1>
          ) : (
            <h1 className="font-bold text-2xl">
              Selected Player ({seletePlayer.length}/{players.length})
            </h1>
          )}
        </div>
        <div>
          <button
            onClick={() => setSelectType("Available")}
            className={`btn  ${selectType === "Available" ? "bg-[#E7FE29]" : ""} rounded-l-2xl  rounded-r-none`}
          >
            Available
          </button>
          <button
            onClick={() => setSelectType("Selected")}
            className={`btn  ${selectType === "Selected" ? "bg-[#E7FE29]" : ""} rounded-r-2xl  rounded-l-none`}
          >
            Selected ({seletePlayer.length})
          </button>
        </div>
      </div>
      {selectType === "Available" ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3  gap-4">
          {players.map((player, index) => (
            <ShowAvilable
              seletePlayer={seletePlayer}
              setSeletPlayer={setSeletPlayer}
              key={index}
              player={player}
              setCoine={setCoine}
              coine={coine}
            ></ShowAvilable>
          ))}
        </div>
      ) : (
        <Selected
        coine={coine}
        setCoine={setCoine}
          seletePlayer={seletePlayer}
          setSeletPlayer={setSeletPlayer}
        ></Selected>
      )}
    </div>
  );
};

export default Available;