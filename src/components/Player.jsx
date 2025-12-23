import React from "react";

const Player = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image,
}) => {
  return (
    <div className="bg-pink-100 rounded-xl shadow-lg p-4 w-72 hover:scale-105 transition">
      <img
        src={image}
        alt={name}
        className="w-full h-40 object-cover rounded-md"
      />

      <div className="mt-4 text-center">
        <h2 className="text-xl font-bold">{name}</h2>
        <p className="text-pink-600">{team}</p>

        <div className="mt-2 text-sm">
          <p>🌍 {nationality}</p>
          <p>👕 #{jerseyNumber}</p>
          <p>🎂 {age} years</p>
        </div>
      </div>
    </div>
  );
};

/* Default Props */
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/300",
};

export default Player;
