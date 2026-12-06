export const SCRIPT = {
  intro: [
    'Wren: The dusk is closing in. I have to relight the beacon before nightfall.',
    'Wren: The key is somewhere near the gull, and the lamp needs oil and a flame.',
  ],
  gull: [
    'Wren: Hello, feathered friend. Have you seen a key?',
    'Gull: Squawk! Bring me a fish and perhaps we can talk.',
  ],
  gullFed: [
    'Wren: Thanks for the key, little friend. Stay safe tonight.',
    'Gull: Squawk! The sea is yours to watch.',
  ],
  crate: [
    'Wren: This crate is tied up tight. There might be something useful inside.',
    'Wren: A hook is caught in the rope. That could reach the key in the nest.',
  ],
  door: [
    'Wren: The lamp room is locked. I need the key—and a way to reach it.',
  ],
  oil: [
    'Wren: A flask of lamp oil. Just what the beacon needs.',
  ],
  lamp: [
    'Wren: The lamp is dry. I should pour in the oil before lighting it.',
  ],
  finale: [
    'Wren: The beacon shines again, guiding ships safely home.',
    'Wren: Another dusk, another safe passage. The lighthouse is alive.',
  ],
};

export function pick(key, state = {}) {
  if (key === 'gull' && state.gullFed) return SCRIPT.gullFed;
  return SCRIPT[key] || [];
}
