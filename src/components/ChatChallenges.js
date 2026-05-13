import React, { useState } from "react";
import "./ChatChallenges.css";

function WordGuessingGame() {
  const [target, setTarget] = useState("");
  const [retries, setRetries] = useState(0);
  const [score, setScore] = useState(0);
  const [guess, setGuess] = useState("");
  const [hint1Used, setHint1Used] = useState(false);
  const [hint2Used, setHint2Used] = useState(false);
  const [message, setMessage] = useState("Click on Play Game to start");

  const fruits = [
    "apple",
    "tomato",
    "litchi",
    "mango",
    "kiwi",
    "grapes",
    "cherry",
    "banana",
    "apricot",
    "guava",
    "orange",
    "papaya",
    "pear",
    "peach",
  ];
  const coding = [
    "python",
    "java",
    "variable",
    "function",
    "loop",
    "algorithm",
    "debugging",
    "syntax",
    "class",
    "recursion",
    "library",
  ];
  const movies = [
    "action",
    "comedy",
    "thriller",
    "drama",
    "romance",
    "fantasy",
    "horror",
    "animation",
    "mystery",
  ];
  const animals = [
    "ant",
    "panda",
    "giraffe",
    "bear",
    "cheetah",
    "lizard",
    "wolf",
    "zebra",
    "cobra",
    "penguin",
    "frog",
    "rabbit",
    "lion",
    "monkey",
    "ostrich",
    "peacock",
    "raccoon",
    "sheep",
    "dog",
    "squirrel",
    "tiger",
  ];
  const stationary = [
    "notebook",
    "tape",
    "pencil",
    "eraser",
    "sharpener",
    "files",
    "fevicol",
    "inkpot",
    "chalk",
    "duster",
    "glue",
    "paper",
    "chart",
    "colours",
    "stapler",
    "marker",
    "staples",
    "calculator",
    "envelope",
    "register",
  ];

  const startNewGame = () => {
    setRetries(0);
    setHint1Used(false);
    setHint2Used(false);
    setGuess("");
    const allWords = fruits.concat(coding, movies, animals, stationary);
    const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
    setTarget(randomWord);

    if (fruits.includes(randomWord)) {
      setMessage("Your word is a Fruit.");
    } else if (coding.includes(randomWord)) {
      setMessage("Your word is related to Coding.");
    } else if (movies.includes(randomWord)) {
      setMessage("Your word is a Movie Genre.");
    } else if (animals.includes(randomWord)) {
      setMessage("Your word is an Animal.");
    } else if (stationary.includes(randomWord)) {
      setMessage("Your word is related to Stationary.");
    }
  };

  const handleGuess = () => {
    if (guess === "") {
      setMessage("Please enter a word.");
      return;
    }

    if (guess !== target) {
      setRetries(retries + 1);
      setMessage(`Wrong Guess! Try Again`);
    } else {
      if (hint1Used || hint2Used) {
        setScore(score + 2);
      } else if (hint1Used & hint2Used) {
        setScore(score + 1);
      } else {
        setScore(score + 3);
      }
      setMessage(`Correct! You guessed the word in ${retries} tries.`);
    }

    setGuess("");
  };

  const useHint1 = () => {
    if (hint1Used) return; // Prevent using hint 1 more than once per game
    setHint1Used(true);

    if (score > 0) {
      setScore(score - 1); // Only decrease score if it's greater than 0
    }

    setMessage(`Hint 1: The word starts with "${target[0]}"`);
  };

  const useHint2 = () => {
    if (hint2Used) return; // Prevent using hint 2 more than once per game
    setHint2Used(true);

    if (score > 0) {
      setScore(score - 1); // Only decrease score if it's greater than 0
    }

    setMessage(`Hint 2: The word is ${target.length} letters long`);
  };

  const revealAnswer = () => {
    setMessage(`The word is ${target}. Click on Play Game to start a new game`);
  };

  return (
    <div className="game-container">
      <h2>Word Guessing Game</h2>

      <div className="play-button">
        <button onClick={startNewGame}>Play Game</button>
      </div>

      <div className="guess-section">
        <input
          type="text"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Enter your guess"
        />
        <button onClick={handleGuess}>Guess</button>
      </div>

      <div className="hint-buttons">
        <button onClick={useHint1}>Hint 1</button>
        <button onClick={useHint2}>Hint 2</button>
        <button onClick={revealAnswer}>Reveal the Word</button>
      </div>

      <div className="messages">
        <p>{message}</p>
        <p>Score: {score}</p>
        <p>Retries: {retries}</p>
      </div>

      <div className="contributors">
        <p>Top Contributors:</p>
        <ul>
          <li>John Doe - 10 points</li>
          <li>Jane Smith - 8 points</li>
        </ul>
      </div>
    </div>
  );
}

export default WordGuessingGame;
