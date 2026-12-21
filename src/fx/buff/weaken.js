import { rise } from "../_kit.js";

export const meta = {
  name: "Weaken",
  desc: "The opposite of a buff: a dull red curtain sinks, arrows point down and a cracked sword falls apart.",
  tags: ["buff","weaken","one-shot"],
  size: [110, 150],
  origin: [55, 126],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#140a10","#30121e","#5a1c2c","#8a2c38","#b84c4c","#dc8878","#f4ccb8","#fff0e6"], seed: 1 },
};

const ICON = ["......#..", ".....#o#.", ".....#o#.", "....#o#..", ".....##..", "....#o#..", "....#o#..", "....#o#..", "..#xxxxx.", "....#w#..", "....#w#..", ".....#..."];
export const create = (o) => rise(meta, ICON, o, -1);
