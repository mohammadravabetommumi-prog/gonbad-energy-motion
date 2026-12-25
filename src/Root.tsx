import React from "react";
import { Composition } from "remotion";
import { EnergyCampaign } from "./scenes/EnergyCampaign";

export const Root: React.FC = () => (
  <Composition id="EnergyCampaign" component={EnergyCampaign} durationInFrames={1650} fps={30} width={1080} height={1920} />
);
