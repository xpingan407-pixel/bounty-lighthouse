export const HOTSPOTS = [
  {
    id: 'gull',
    label: 'Gull',
    verb: 'talk to',
    x: 250,
    y: 288,
    r: 60,
    hitTest(x, y) {
      return (x - this.x) ** 2 + (y - this.y) ** 2 <= this.r ** 2;
    },
  },
  {
    id: 'crate',
    label: 'Roped crate',
    verb: 'inspect',
    x: 620,
    y: 506,
    r: 80,
    hitTest(x, y) {
      return (x - this.x) ** 2 + (y - this.y) ** 2 <= this.r ** 2;
    },
  },
  {
    id: 'door',
    label: 'Lamp room door',
    verb: 'open',
    x: 1010,
    y: 292,
    r: 70,
    hitTest(x, y) {
      return (x - this.x) ** 2 + (y - this.y) ** 2 <= this.r ** 2;
    },
  },
];

export function cursorFor(hoverId, selectedId) {
  return hoverId || selectedId ? 'pointer' : 'crosshair';
}
