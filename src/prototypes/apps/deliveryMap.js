// The geometry of the courier's map, shared by the drawing and the pins over it.
export const MAP = { width: 244, height: 176, start: { x: 22, y: 154 } }

// One leg of the route per stop, drawn along the streets of the map.
export const legs = [
  'M22 154V140H52V99',
  'M52 99V62H103',
  'M103 62H133V99H168',
  'M168 99V62H188V34',
]
export const spots = [{ x: 52, y: 99 }, { x: 103, y: 62 }, { x: 168, y: 99 }, { x: 188, y: 34 }]
