import { rise } from "../_kit.js";

export const meta = {
  name: "Attack up",
  desc: "A red column rises with a sword in it; the blade flashes and arrows climb on both sides.",
  tags: ["buff","attack","up","one-shot"],
  size: [110, 150],
  origin: [55, 126],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#2a0610","#6a0f1c","#c0222c","#ff5038","#ff9a50","#ffd890","#fff4d8","#ffffff"], seed: 1 },
};

const ICON = ["......#..", ".....#o#.", ".....#o#.", ".....#o#.", ".....#o#.", ".....#o#.", ".....#o#.", ".....#o#.", "...#xxxxx", ".....#w#.", ".....#w#.", "......#.."];
export const create = (o) => rise(meta, ICON, o);
