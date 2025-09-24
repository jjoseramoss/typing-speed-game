import React, { useState, useEffect } from "react";

const SpeedTypingGame = ( { quote, character, anime }) => {

  const [typed, setTyped] = useState("");
  const [notTyped, setNotTyped] = useState(quote);


  const handleChange = (e) => {
    setTyped(e.target.value)
    console.log(typed);

    // get size of current typed
    let sizeOfTyped = typed.length;

    if(quote.substring(0, sizeOfTyped) == typed){
      let not_typed_words = quote.substring(sizeOfTyped);

      setNotTyped(not_typed_words+1);
    }
    console.log(notTyped)


  }

  return (
    <div className="w-1/2 ">
        <h2 className="text-4xl"><span className="bg-custom-highlightblue">{typed}</span>{notTyped}</h2>
        <p className="text-right">Character: {character}</p>
        <p className="text-right">Anime: {anime.name}</p>

        <hr className="m-4"/>
        {/* Stats tab -Time left, current words per minute (WPM), characters per minute(CPM) */}
        <div className="flex justify-around">

          {/* Time Left */}
          <div className="">
            <h2 className="">Time Left: </h2>
            <p className="">10</p>
          </div>

          {/* Words per minute */}
          <div className="">
            <h2 className="">WPM: </h2>
            <p className="">10</p>
          </div>

          {/* Characters per minute */}
          <div className="">
            <h2 className="">CPM: </h2>
            <p className="">10</p>
          </div>

          {/* Button to reset game */}
          <button className="rounded bg-custom-blue hover:bg-custom-darkblue transition p-2">Retry</button>
        
        </div>

        <input type="text" className="bg-green-200 text-black p-2 m-4 items-center" onChange={handleChange}/>
    </div>
  );
};

export default SpeedTypingGame;
