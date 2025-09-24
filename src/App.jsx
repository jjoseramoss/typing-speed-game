import React, { useState, useEffect } from "react";
import SpeedTypingGame from "./components/SpeedTypingGame";
import NavBar from "./components/NavBar";

import './App.css'

const App = () => {
  const [quoteObject, setQuoteObject] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://animotto-api.onrender.com/api/quotes/random")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((quoteObject) => setQuoteObject(quoteObject))
      .catch((error) => setError(error));
  }, []);

  if (error) {
    return <div>{error.message}</div>;
  }

  return (
    <div className="h-screen bg-custom-knightGray flex flex-col">
          {/* Title section - I want the Typo... to have animation of it actually typing */}
          <NavBar />

        <main className="flex-1 flex flex-col justify-center items-center px-4 text-white font-mono">
          
          {/* I want this section to contain what will be needed to type */}
          {quoteObject && (
            <SpeedTypingGame
              quote={quoteObject.quote}
              character={quoteObject.character}
              anime={quoteObject.anime}
            />
          )}

        </main>
    </div>
  );
};

export default App;
