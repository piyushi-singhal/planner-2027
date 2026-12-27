'use strict';
/* ---------- the planner starts empty. These are only shapes and defaults ---------- */
/* when the three main tasks sit in the day */
const DAY = [
  { id: 'k0', s: 540, m: 90, slot: 0 },
  { id: 'k2', s: 900, m: 45, slot: 2 },
  { id: 'k1', s: 1140, m: 60, slot: 1 },
];
/* star positions for skill trails, one shape after another */
const TRAILS = [
  [
    [30, 120],
    [90, 95],
    [140, 110],
    [195, 60],
    [262, 26],
  ],
  [
    [40, 60],
    [70, 110],
    [150, 75],
    [230, 110],
    [260, 60],
  ],
  [
    [24, 105],
    [85, 55],
    [140, 95],
    [200, 40],
    [270, 85],
  ],
  [
    [35, 40],
    [80, 90],
    [150, 118],
    [220, 90],
    [265, 40],
  ],
  [
    [40, 115],
    [75, 50],
    [150, 22],
    [225, 50],
    [260, 115],
  ],
  [
    [40, 30],
    [95, 60],
    [140, 90],
    [200, 70],
    [245, 118],
  ],
  [
    [25, 75],
    [90, 40],
    [150, 75],
    [210, 110],
    [272, 75],
  ],
  [
    [50, 115],
    [105, 85],
    [125, 35],
    [200, 30],
    [250, 90],
  ],
];
/* loose thoughts for the opening, until there are goals of your own */
const DRIFT = [
  'a place to see',
  'a book to finish',
  'call home',
  'learn something new',
  'drink more water',
  'that one idea',
  'sleep earlier',
  'save a little',
  'move more',
  'write it down',
  'a song to learn',
  'say no kindly',
  'tidy the desk',
  'cook at home',
  'long walks',
  'old friends',
  'new friends',
  'finish it',
  'start again',
  'rest',
  'a small trip',
  'less scrolling',
  'be brave',
  'ask for help',
];
