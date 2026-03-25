import CardSelected from "./CardSelected";

const Selected = ({ seletePlayer, setSeletPlayer, setCoine, coine }) => {
  const handelDelete = (player) => {
    console.log(seletePlayer, "seletePlayer");
    const fillter = seletePlayer.filter(
      (setSeletdPlayer) => setSeletdPlayer.player_name != player.player_name,
    );
    console.log(fillter, "fillter");

    setSeletPlayer(fillter);
    setCoine(coine + player.price);
  };
  // console.log(seletePlayer,"seletePlayer")
  return (
    <div>
      {seletePlayer.length === 0 ? ( //problem
        <div className="h-100 flex flex-col items-center justify-center">
          <h1 className="font-bold text-3xl">No Player selectd yet</h1>
          <h1 className="font-bold text-3xl text-gray-300 ">
            Go To Available tab select Player
          </h1>
        </div>
      ) : (
        seletePlayer.map((player, index) => (
          <CardSelected
            handelDelete={handelDelete}
            key={index}
            player={player}
            setSeletPlayer={setSeletPlayer}
          ></CardSelected>
        ))
      )}
    </div>
  );
};

export default Selected;
