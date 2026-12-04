import React from "react";
import { Composition } from "remotion";
import { AIShort, AI_SHORT_DURATION, AI_SHORT_FPS } from "./compositions/AIShort";
import { BridgeShort } from "./videos/bridge/Bridge";
import { TOTAL, FPS } from "./videos/bridge/story";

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
      <Composition
        id="BridgeShort"
        component={BridgeShort}
        durationInFrames={TOTAL}
        fps={FPS}
        width={1440}
        height={2560}
      />
    </>
  );
};
