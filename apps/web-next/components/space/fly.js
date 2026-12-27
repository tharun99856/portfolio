// Names and types for the "fly into the box" view transition.
// A division page box and its item page share one view-transition name, so the
// box grows into the page (and the page shrinks back into the box on return).

export const boxName = (href) => `box${href.replace(/[^a-zA-Z0-9]+/g, '-')}`;

// Link transitionTypes: going deeper into a box, and coming back out of one.
export const FLY_IN = ['fly-in'];
export const FLY_OUT = ['fly-out'];
