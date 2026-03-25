import React, { useState } from "react";
import { FaFlag, FaStar, FaUserAlt } from "react-icons/fa";
import { toast } from "react-toastify";

const ShowAvilable = ({
  player,
  setCoine,
  coine,
  seletePlayer,
  setSeletPlayer,
}) => {
  const [isSelect, setIsSelect] = useState(false);
  // console.log(player.price);

  const handelChosePlayer = () => {
    let newCoine = coine - player.price;
    if (newCoine >= 0) {
      setCoine(coine - player.price);
    } else {
      toast.error("Not Enough coin to Purchase this player ");
      return;
    }
    toast.success(`${player.player_name} is select`);
    setIsSelect(true);
    setSeletPlayer([...seletePlayer,player])
  };

  return (
    <>
      <div className="card bg-base-100 w-96 h-120 shadow-sm">
        <figure className="px-10 pt-10  ">
          <img
            src={player.img_url}
            alt="Shoes"
            className="rounded-2xl h-65 w-full"
          />
        </figure>
        <div className="card-body ">
          <h2 className="card-title flex items-center">
            <FaUserAlt></FaUserAlt>
            {player.player_name}
          </h2>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 font-bold">
              <FaFlag></FaFlag>
              {player.player_country}
            </div>
            <div>
              <button className="btn">{player.playing_role}</button>
            </div>
          </div>
          <hr className="m-3 text-gray-400"></hr>
          <p className="font-bold flex items-center">
            Player Rating : ({player.player_rating}) <FaStar></FaStar>
          </p>
          <div className="flex justify-between items-center font-semibold">
            <div>{player.batting_style}</div>
            <div>{player.bowling_style}</div>
          </div>
          <div className="flex justify-between items-center font-semibold">
            <div>
              <p className="font-semibold text-xl">
                Price: $ <span>{player.price}</span>
              </p>
            </div>
            <div>
              <button
                className="btn"
                onClick={handelChosePlayer}
                disabled={isSelect ? true : false}
              >
                {isSelect === true ? "Selected" : "Choose Player"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShowAvilable;
