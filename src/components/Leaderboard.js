import React from "react";

function Leaderboard({ scores }) {
  return (
    <div>
      <h2>Leaderboard</h2>
      <ol>
        {scores.map((score, index) => (
          <li key={index}>
            {score.name}: {score.points}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Leaderboard;
