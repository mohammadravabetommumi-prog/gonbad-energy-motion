export type MouthShape = "rest" | "A" | "E" | "O" | "M";
export type MouthCue = { startFrame:number; endFrame:number; shape:MouthShape };
/** Frame-locked viseme cues. Replace these timing samples with cues aligned to the final Persian voice recording. */
export const campaignVisemes: MouthCue[] = [
  {startFrame:0,endFrame:10,shape:"M"},
  {startFrame:10,endFrame:25,shape:"A"},
  {startFrame:25,endFrame:40,shape:"E"},
  {startFrame:40,endFrame:54,shape:"O"},
  {startFrame:54,endFrame:72,shape:"M"},
  {startFrame:72,endFrame:95,shape:"A"},
];
export const mouthShapeAtFrame = (frame:number):MouthShape =>
  campaignVisemes.find((cue)=>frame>=cue.startFrame && frame<cue.endFrame)?.shape ?? "rest";
