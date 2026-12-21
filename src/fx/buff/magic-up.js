import { rise, PAL } from "../_kit.js";

export const meta = {
  name: "Magic up",
  desc: "A violet column rises with a star in it; small stars circle as it goes.",
  tags: ["buff","magic","up","one-shot"],
  size: [110, 150],
  origin: [55, 126],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: PAL.arcane, seed: 1 },
};

const ICON = ["....#....", "...#o#...", "...#o#...", "####oo###", "#ooowxxx#", ".#oowxx#.", "..#oox#..", ".#ooxxx#.", ".#o###x#.", "##.....##"];
export const create = (o) => rise(meta, ICON, o);
