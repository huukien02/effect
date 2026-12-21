import { rise } from "../_kit.js";

export const meta = {
  name: "Speed up",
  desc: "A green column rises with a winged boot's worth of chevrons, streaks racing past.",
  tags: ["buff","speed","up","one-shot"],
  size: [110, 150],
  origin: [55, 126],
  duration: 1.6,
  loop: false,
  fps: 30,
  bg: "ground",
  options: { palette: ["#06240e","#0e5024","#1c9040","#44d05c","#8cf07c","#ccffb0","#f0ffe4","#ffffff"], seed: 1 },
};

const ICON = ["#..#..#..", "##.##.##.", "#o##o##o#", ".#o##o##o", "..#o##o##", ".#o##o##o", "#o##o##o#", "##.##.##.", "#..#..#.."];
export const create = (o) => rise(meta, ICON, o);
