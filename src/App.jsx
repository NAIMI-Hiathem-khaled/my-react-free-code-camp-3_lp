import React, { useState } from "react";
import "./App.css";
import SwitchExample from './SwitchExample';

function App() {
  const [volume, setVolume] = useState(50);
  const [power, setPower] = useState(true);
  const [displayText, setDisplayText] = useState("");

  const AudioClip = [
    {
      keyTrigger: "Q",
      url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3",
      description: "Heater 1",
    },
    {
      keyTrigger: "W",
      url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3",
      description: "Heater 2",
    },
    {
      keyTrigger: "E",
      url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3",
      description: "Heater 3",
    },
    {
      keyTrigger: "A",
      url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3",
      description: "Heater 4",
    },
    {
      keyTrigger: "S",
      url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3",
      description: "Clap",
    },
    {
      keyTrigger: "D",
      url: "https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3",
      description: "Open HH",
    },
    {
      keyTrigger: "Z",
      url: "https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3",
      description: "Kick n' Hat",
    },
    {
      keyTrigger: "X",
      url: "https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3",
      description: "Kick",
    },
    {
      keyTrigger: "C",
      url: "https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3",
      description: "Closed HH",
    },
  ];

  const playSound = (keyTrigger) => {
    if (!power) return; // Don't play if power is off

    const clip = AudioClip.find((clip) => clip.keyTrigger === keyTrigger);
    if (!clip) return;

    const audio = new Audio(clip.url);
    audio.volume = volume / 100;
    audio.play().catch((e) => console.error("Audio error:", e));

    setDisplayText(clip.description);
  };

  const handleKeyPress = (e) => {
    const key = e.key.toUpperCase();
    if (AudioClip.some((clip) => clip.keyTrigger === key)) {
      playSound(key);
    }
  };

  React.useEffect(() => {
    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, [volume, power]);

  return (
    <div>
      <h1>Build a Drum Machine</h1>
      <div className="mainbox">
        <button  className="b" onClick={() => playSound("Q")}>Q</button>
        <button className="b" onClick={() => playSound("W")}>W</button>
        <button  className="b" onClick={() => playSound("E")}>E</button>
        <br />
        <button  className="b" onClick={() => playSound("A")}>A</button>
        <button  className="b" onClick={() => playSound("S")}>S</button>
        <button className="b" onClick={() => playSound("D")}>D</button>
        <br />
        <button className="b" onClick={() => playSound("Z")}>Z</button>
        <button  className="b" onClick={() => playSound("X")}>X</button>
        <button  className="b" onClick={() => playSound("C")}>C</button>
        <br />

        <div className="box_c">
          <label>Power</label>
          <SwitchExample 
            onChange={(checked) => setPower(checked)} 
            checked={power} 
            className="toggle" 
          />
          
          <div className="box_disply_folume">
            {displayText }
            <br />Volume of sond: {volume}
          </div>

          <div className="volume-slider">
            <label>
              <span></span>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;