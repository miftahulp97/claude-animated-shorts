import React from "react";
import { Composition } from "remotion";
import { AIShort, AI_SHORT_DURATION, AI_SHORT_FPS } from "./compositions/AIShort";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AIShort"
        component={AIShort}
        durationInFrames={AI_SHORT_DURATION}
        fps={AI_SHORT_FPS}
        width={1440}
        height={2560}
        defaultProps={{ title: "A Story Is Taking Shape", subtitle: "A new animated short" }}
      />
    </>
  );
};