import React, { useState, useRef, useEffect } from "react";

const SpeedTypingGame = ( { quote, character, anime }) => {
  
  const maxTime = 60;
  const [timeLeft, setTimeLeft] = useState(maxTime)
  const [mistakes, setMistakes] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [WPM, setWPM] = useState(0)
  const [CPM, setCPM] = useState(0)
  const inputRef = useRef(null)
  const charRefs = useRef([])
  const [correctWrong, setCorrectWrong] = useState([])

  useEffect(() => {
    inputRef.current.focus()
    setCorrectWrong(Array(charRefs.current.length).fill(''))
  }, []);

  useEffect(() => {
    let interval;
    if(isTyping && timeLeft > 0){
      interval = setInterval(() => {
        
        setTimeLeft(timeLeft - 1);
        let correctChars = charIndex - mistakes;
        let totalTime = maxTime - timeLeft;

        let cpm = correctChars * (60 / totalTime);
        cpm = cpm < 0 || !cpm || cpm === Infinity ? 0 : cpm;
        setCPM(parseInt(cpm, 10));

        let wpm = Math.round((correctChars / 5 / totalTime) * 60);
        wpm = wpm < 0 || !wpm || wpm == Infinity ? 0 : wpm;
        setWPM(wpm);
      }, 1000);
    } else if(timeLeft === 0){
      clearInterval(interval);
      setIsTyping(false)

    }

    return () => {
      clearInterval(interval);
    }
  }, [isTyping, timeLeft]);

  const resetGame = () => {
    setIsTyping(false);
    setTimeLeft(maxTime);
    setCharIndex(0);
    setMistakes(0);
    setCPM(0);
    setWPM(0);
    setCorrectWrong(Array(charRefs.current.length).fill(''));
    inputRef.current.focus();
  }

  const handleChange = (e) => {
    const characters = charRefs.current;
    let currentChar = charRefs.current[charIndex];
    let typedChar = e.target.value.slice(-1) // last character typed
    if(charIndex < characters.length && timeLeft > 0){
      if(!isTyping){
        setIsTyping(true)
      }

      if(typedChar === currentChar.textContent){
        setCharIndex(charIndex + 1);
        correctWrong[charIndex] = " correct "
      } else {
        setCharIndex(charIndex + 1);
        setMistakes(mistakes + 1)
        correctWrong[charIndex] = " wrong "

      }
      if(charIndex === characters.length - 1) setIsTyping(false)
    } else {
  setIsTyping(false)
  }
  }

  

  return (
    <div className="w-1/2 ">

        {/* display characters as a map */}
        <div className="select-none">
          {/* create input field inside the text */}
          <input type="text" className="input-field opacity-0 -z-999 position-absolute" ref={inputRef} onChange={handleChange}/>
          {
            
            quote.length >= 1 ? quote.split("").map((char, index) => (
              <span className={`char ${index === charIndex ? " border-b border-blue-500 " : ""} ${correctWrong[index]} text-4xl`} ref={(e) => charRefs.current[index] = e}>{char}</span>
            )) : <p>Hello</p>
          }
          {/* <h2 className="text-4xl"><span className="bg-custom-highlightblue">{typed}</span>{notTyped}</h2> */}
          <p className="text-right">Character: {character}</p>
          <p className="text-right">Anime: {anime.name}</p>
        </div>

        <hr className="m-4"/>
        {/* Stats tab -Time left, current words per minute (WPM), characters per minute(CPM) */}
        <div className="flex justify-around">

          {/* Time Left */}
          <div className="">
            <h2 className="">Time Left: </h2>
            <p className=""><strong>{timeLeft}</strong></p>
          </div>

          {/* Mistakes */}
          <div className="">
            <h2 className="">Mistakes: </h2>
            <p className=""><strong>{mistakes}</strong></p>
          </div>

          {/* Words per minute */}
          <div className="">
            <h2 className="">WPM: </h2>
            <p className=""><strong>{WPM}</strong></p>
          </div>

          {/* Characters per minute */}
          <div className="">
            <h2 className="">CPM: </h2>
            <p className=""><strong>{CPM}</strong></p>
          </div>

          {/* Button to reset game */}
          <button onClick={resetGame} className="rounded bg-custom-blue hover:bg-custom-darkblue transition p-2">Retry</button>
        
        </div>

    </div>
  );
};

export default SpeedTypingGame;
