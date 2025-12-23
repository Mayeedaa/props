import React from "react";
import Player from "./Player";
import players from "../players";

const PlayersList = () => {
  return (
    <div className="min-h-screen bg-pink-200 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">
         FIFA Player Cards
      </h1>

      <div className="flex flex-wrap gap-6 justify-center">
        {players.map((player, index) => (
          <Player key={index} {...player} />
        ))}
      </div>
    </div>
  );
};

export default PlayersList;
