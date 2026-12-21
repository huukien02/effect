import { rise } from "../_kit.js";

export const meta = {
  name: "Defense up",
  desc: "A blue column rises with a shield in it that rings like a bell; arrows climb on both sides.",
  tags: ["buff","defense","up","one-shot"],
  size: [124, 156],
  origin: [62, 130],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#08122e","#14306c","#2660c0","#4a9cf0","#8accff","#c8ecff","#f0faff","#ffffff"], seed: 1 },
};

const ICON = ["#########", "#ooooxxx#", "#ooooxxx#", "#oowwwxx#", "#ooowxxx#", "#ooowxxx#", ".#oooxx#.", ".#oooxx#.", "..#oox#..", "...###..."];
export const create = (o) => rise(meta, ICON, o);
