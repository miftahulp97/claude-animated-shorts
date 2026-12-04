import React, { useEffect, useState } from "react";
import { Audio, continueRender, delayRender, staticFile } from "remotion";
import { WordCaptions, WordCue } from "../../components/WordCaptions";

export const BridgeNarration: React.FC = () => {
  const [words, setWords] = useState<WordCue[]>([]);
  const [handle] = useState(() => delayRender("bridge word captions"));
  useEffect(() => {
    fetch(staticFile("bridge/words.json"))
      .then((response) => {
        if (!response.ok) throw new Error(`Could not load word timings: ${response.status}`);
        return response.json();
      })
      .then((data: WordCue[]) => setWords(data))
      .catch((error) => console.error(error))
      .finally(() => continueRender(handle));
  }, [handle]);

  return (
    <>
      <Audio src={staticFile("bridge/mix.wav")} />
      {words.length > 0 ? <WordCaptions words={words} /> : null}
    </>
  );
};
