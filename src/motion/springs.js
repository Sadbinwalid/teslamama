// Spring presets in the Fluid Functionalism vocabulary: motion as
// information, not decoration. Use these instead of CSS easing curves so
// transitions feel physical rather than scripted.
export const springs = {
  // General-purpose UI motion (hover, press, layout shifts).
  gentle: { type: 'spring', stiffness: 260, damping: 26, mass: 0.9 },

  // Snappier — for direct manipulation (drag release, toggle flips).
  snappy: { type: 'spring', stiffness: 420, damping: 30, mass: 0.7 },

  // Soft — for ambient, less attention-grabbing transitions (page fades).
  soft: { type: 'spring', stiffness: 140, damping: 22, mass: 1.1 },

  // Bouncy — for reveals/entrances where a small overshoot adds character.
  bouncy: { type: 'spring', stiffness: 320, damping: 18, mass: 0.8 },
}
