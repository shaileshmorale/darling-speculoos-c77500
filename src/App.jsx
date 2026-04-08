import React, { useState } from "react";

const choices = ["rock", "paper", "scissors"];


const emojiMap = {
  rock: "🪨",
  paper: "📄",
  scissors: "✂️",
};

function getComputerChoice() {
  return choices[Math.floor(Math.random() * 3)];
}

function getWinner(player, computer) {
  if (player === computer) return "Draw";

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "Player";
  }

  return "Computer";
}

function App() {
  const [rounds, setRounds] = useState(0);
  const [result, setResult] = useState("");
  const [playerMove, setPlayerMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [history, setHistory] = useState([]);
  const [streak, setStreak] = useState(0);
  const [selected, setSelected] = useState("");

  const playGame = (choice) => {
    const compChoice = getComputerChoice();
    const winner = getWinner(choice, compChoice);

    setPlayerMove(choice);
    setComputerMove(compChoice);
    setResult(winner);
    setRounds((prev) => prev + 1);
    setSelected(choice);

    // streak logic
    if (winner === "Player") {
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }

    
    setHistory((prev) => [
      {
        round: rounds + 1,
        player: choice,
        computer: compChoice,
        winner: winner,
      },
      ...prev,
    ]);
  };

  const resetGame = () => {
    setRounds(0);
    setResult("");
    setPlayerMove("");
    setComputerMove("");
    setHistory([]);
    setStreak(0);
    setSelected("");
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Rock Paper Scissors</h1>

      {/* Emoji Buttons */}
      <div>
        {choices.map((choice) => (
          <button
            key={choice}
            onClick={() => playGame(choice)}
            style={{
              margin: "10px",
              padding: "15px",
              fontSize: "35px",
              cursor: "pointer",
              borderRadius: "10px",
              border: "2px solid black",
              backgroundColor:
                selected === choice ? "#ddd" : "#fff",
            }}
          >
            {emojiMap[choice]}
          </button>
        ))}
      </div>

      {/* Stats */}
      <h2>Rounds Played: {rounds}</h2>
      <h3>Win Streak: {streak}</h3>

      {/* Result Display */}
      {playerMove && (
        <div>
          <p style={{ fontSize: "30px" }}>
            Player: {emojiMap[playerMove]}
          </p>
          <p style={{ fontSize: "30px" }}>
            Computer: {emojiMap[computerMove]}
          </p>

          <h2>
            {result === "Draw"
              ? "It's a Draw!"
              : `${result} Wins!`}
          </h2>
        </div>
      )}

      {/* Reset Button */}
      <button
        onClick={resetGame}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
        }}
      >
        Reset Game
      </button>

      {/* History */}
      <h2 style={{ marginTop: "30px" }}>Move History</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {history.map((h, index) => (
          <li key={index}>
            Round {h.round}: {emojiMap[h.player]} vs{" "}
            {emojiMap[h.computer]} → {h.winner}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;