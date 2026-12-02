import React from "react";

export const GrowText: React.FC<{ text: string }> = ({ text }) => {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="word" aria-hidden="true">
          {word.split("").map((ch, cIdx) => (
            <span key={`${ch}-${cIdx}`} className="letter">
              {ch}
            </span>
          ))}
        </span>
      ))}
    </>
  );
};
