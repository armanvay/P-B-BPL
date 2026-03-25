import React from 'react';
import { FaUser } from 'react-icons/fa';
import { MdDelete } from "react-icons/md";





const CardSelected = ({ player, handelDelete }) => {
  // console.log(player)

  return (
    <div className="flex justify-between border p-3 items-center rounded-2xl mb-4">
      <div className="flex items-center gap-4">
        <img className="w-20 h-20 rounded-3xl" src={player.img_url} alt="" />
        <div>
          <h2 className="font-bold text-2xl flex items-center gap-3">
            {" "}
            <FaUser />
            {player.player_name}
          </h2>
          <h3 className="font-semibold">{player.playing_role}</h3>
        </div>
      </div>
      <div>
        <button
          className="cursor-pointer w-10 h-10 flex justify-center items-center size-4 border rounded-2xl"
          onClick={() => handelDelete(player)}
        >
          <MdDelete />
        </button>
      </div>
    </div>
  );
};

export default CardSelected;