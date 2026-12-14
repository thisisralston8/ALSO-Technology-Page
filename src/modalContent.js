/* What's inside the Explore modal's three cards: the copy and the media
   slots, laid out after the Figma frames (Brand Campaign → Hardware /
   Software / Autonomy, desktop and mobile). The desktop frames are the
   source of truth for the words.

   A layer is a list of blocks, top to bottom:
     hero       one wide piece of media under the headline
     lede       a large centred paragraph
     rows       media beside text, one per row ('alt' alternates sides,
                'left' keeps the media on the left)
     grid       media over text, `cols` across
     features   one wide visual (a collage, exported as one image or video)
                over a centred title and text, one after another; with
                `card: true`, a photo in a rounded card instead
   A lede is centred unless it has `align: 'left'` (then it sits under the
   headline, `width` of the 1127 wide, as its Figma text box).
     statement  a big centred headline with a paragraph under it

   A layer's `gap` (Figma px at 1127 wide) spaces its blocks, if not the
   usual 128 (all three frames use 180 now).

   Every piece of media is a *slot*. What fills it — an image or a video —
   and its shape are settings (Isometric platform → Modal content), with
   separate desktop and phone values like every other setting. The keys are
   flat (`modalMedia_hw1`, `modalRatio_hw1`, …) so a phone override is one
   key, the same as any other. */

/* Spare areas: each layer's list of image + text areas runs to six. The ones
   past the Figma frames start switched off (Show, `modalOn_<slot>`), with
   placeholder words, ready to be switched on and filled in the panel. */
const MAX_AREAS = 6;
const spares = (layer, have) => Array.from({ length: MAX_AREAS - have }, (_, k) => ({
  slot: `${layer}${have + k + 1}`, spare: true,
  title: 'A new headline.', text: 'A sentence or two about this, set in the panel.',
}));

export const MODAL_LAYERS = [
  {
    id: 'hw', name: 'Hardware', gap: 180,
    blocks: [
      { kind: 'hero', slot: 'hwHero' },
      { kind: 'lede', text: 'Born of Rivian, ALSO applies the same design and production principles that yielded R1 and R2 to smaller form factors. The end result? A spectrum of capable vehicles, from delivery robot to microcar, designed to fit the unique needs of our most commonly taken trips—short ones.' },
      // Photographs in rounded cards (895 wide), not exported collages.
      { kind: 'features', card: true, items: [
        { slot: 'hw1', title: 'Printed to perfection.', text: 'Built to the exact specifications and requirements of each vehicle, ALSO PCBs ensure a perfect harmony of form and function.' },
        { slot: 'hw2', title: 'Rides of epic propulsions.', text: 'ALSO propulsion systems, like TM-B’s DreamRide, aren’t just designed and calibrated in-house—every single motor is wound in-house.' },
        { slot: 'hw3', title: 'A shock to the systems.', text: 'Software-defined systems like brake-by-wire, drive-by-wire, and steer-by-wire simply don’t exist in vehicles smaller than cars—until now.' },
        ...spares('hw', 3),
      ] },
    ],
  },
  {
    id: 'sw', name: 'Software', gap: 180,
    blocks: [
      { kind: 'lede', align: 'left', width: 801, text: 'ALSO vehicles are software-defined. That means everything, from propulsion to braking to UI, runs on software. Built in concert with the vehicle hardware, ALSO software is what makes an ordinary ride extraordinary.' },
      { kind: 'features', items: [
        { slot: 'sw1', title: 'Built to get better.', text: 'Always improving, always impressing. With deep software integration, ALSO vehicles receive over-the-air updates (OTAs) that range from different ways to ride to security features.' },
        { slot: 'sw2', title: 'Full stack smarts.', text: 'Full stack architecture means that data and software pervade the ALSO experience. This makes for some of the world’s most intelligent and connected vehicles.' },
        { slot: 'sw3', title: 'State of the architecture.', text: 'Zonal architecture is the most modern automotive standard. Strategically placed compute modules unlock powerful functionality, and yield more cohesive OTAs.' },
        ...spares('sw', 3),
      ] },
    ],
  },
  {
    id: 'au', name: 'Autonomy', gap: 180,
    blocks: [
      { kind: 'lede', align: 'left', width: 838, text: 'ALSO is partnering with Rivian to expand the Rivian Autonomy Platform into smaller vehicles. Not limited to passenger transport alone, ALSO’s autonomous vehicles are set to transform meal delivery, e-commerce, and logistics.' },
      { kind: 'features', items: [
        { slot: 'au3', title: 'An intelligent head start.', text: 'ALSO is building on top of Rivian Autonomy, one of the most capable real-world driving data models in the world.' },
        { slot: 'au1', title: 'A flywheel on wheels', text: 'With every ALSO or Rivian ride the model gets smarter. It’s a positive feedback loop that grows with each new set of wheels.' },
        { slot: 'au2', title: 'Scaled from square one.', text: 'Automotive-grade compute architecture—cost-effective at scale—doesn’t get built overnight. It’s ALSO’s hardware foundation.' },
        { slot: 'au4', title: 'Up and running on AV 2.0', text: 'AV2.0 is the next-generation autonomous vehicle model. Similar to LLMs, it’s an end-to-end neural network built on reasoning versus rules. Capable of 250 trillion operations per second (TOPS), ALSO’s on-board processor and in-vehicle inference platform combine and analyze massive data streams simultaneously.' },
        ...spares('au', 4),
      ] },
    ],
  },
];

// Every slot, in reading order, with a label for the panel and the starting
// shapes from the Figma frames (desktop, phone).
const SHAPES = {
  hero: ['16:9', '4:5'],
  rows: { alt: ['16:10', '5:4'], left: ['1:1', '1:1'] },
  grid: { 3: ['9:8', '1:1'], 2: ['4:3', '1:1'] },
  features: ['16:9', '16:9'],
  cards: ['3:2', '5:4'],
};
export const MODAL_SLOTS = MODAL_LAYERS.flatMap((l) => l.blocks.flatMap((b) => {
  if (b.kind === 'hero') return [{ id: b.slot, layer: l.name, label: 'Hero', shape: SHAPES.hero }];
  if (b.kind === 'rows') return b.items.map((it) => ({ id: it.slot, layer: l.name, label: it.title, shape: SHAPES.rows[b.style] }));
  // A feature's visual (`own`) is always the Figma box, 901 × 506, with the
  // whole file shown in it, standing on its bottom edge: it's a collage
  // exported from Figma, so the caption sits exactly 40 below the picture.
  // A card feature (Hardware) is an ordinary slot: a photo cropped to its
  // shape in a rounded card, 895 wide.
  if (b.kind === 'features') return b.items.map((it, n) => {
    const label = it.spare ? `Area ${n + 1}` : it.title;
    return b.card
      ? { id: it.slot, layer: l.name, label, shape: SHAPES.cards }
      : { id: it.slot, layer: l.name, label, shape: SHAPES.features, own: true };
  });
  if (b.kind === 'grid') return b.items.map((it) => ({ id: it.slot, layer: l.name, label: it.title, shape: SHAPES.grid[b.cols] }));
  return [];
}));

/* Every headline and paragraph, in reading order, as a setting (Isometric
   platform → Modal content), so the copy can be edited — with a phone
   override like anything else. The words above are the defaults. Keys:
   `modalCopy_<id>`, where id is the slot's (`sw1Title`, `sw1Text`), or the
   layer's for its intro and statements (`swLede`, `auStatement0Title`). */
export const copyKey = (id) => `modalCopy_${id}`;
export const MODAL_COPY = MODAL_LAYERS.flatMap((l) => l.blocks.flatMap((b, k) => {
  if (b.kind === 'lede') return [{ id: `${l.id}Lede`, layer: l.name, block: 'Intro', field: 'text', text: b.text }];
  if (b.kind === 'statement') return [
    { id: `${l.id}Statement${k}Title`, layer: l.name, block: b.title, field: 'title', text: b.title },
    { id: `${l.id}Statement${k}Text`, layer: l.name, block: b.title, field: 'text', text: b.text },
  ];
  if (b.items) return b.items.flatMap((it) => [
    { id: `${it.slot}Title`, layer: l.name, slot: it.slot, field: 'title', text: it.title },
    { id: `${it.slot}Text`, layer: l.name, slot: it.slot, field: 'text', text: it.text },
  ]);
  return [];
}));

export const mediaKey = (slot) => `modalMedia_${slot}`;
// A red "FPO" (for placement only) over the picture, marking stand-in art:
// on for Hardware's slots to start, off for the rest.
export const fpoKey = (slot) => `modalFpo_${slot}`;
// Whether an area is shown ('on' / 'off'): the Figma areas start on, the spares off.
export const onKey = (slot) => `modalOn_${slot}`;
export const MODAL_AREAS = MODAL_LAYERS.flatMap((l) => l.blocks.flatMap((b) => (b.items || []).map((it) => ({ ...it, layer: l.name }))));
export const ratioKey = (slot) => `modalRatio_${slot}`;
export const focusXKey = (slot) => `modalFocusX_${slot}`;
export const focusYKey = (slot) => `modalFocusY_${slot}`;

// Shapes offered for a slot. 'auto' is the asset's own shape.
export const RATIOS = ['auto', '21:9', '16:9', '16:10', '3:2', '4:3', '5:4', '9:8', '1:1', '4:5', '3:4', '2:3', '9:16'];

// Defaults for every slot: empty (a placeholder card), the Figma shapes,
// cropped about the centre.
export const MODAL_CONTENT_DEFAULTS = Object.fromEntries([
  ...MODAL_SLOTS.flatMap((s) => [
    [mediaKey(s.id), ''],
    [ratioKey(s.id), s.shape[0]],
    [focusXKey(s.id), 50],
    [focusYKey(s.id), 50],
  ]),
  ...MODAL_COPY.map((c) => [copyKey(c.id), c.text]),
  ...MODAL_AREAS.map((a) => [onKey(a.slot), a.spare ? 'off' : 'on']),
  ...MODAL_SLOTS.map((sl) => [fpoKey(sl.id), sl.layer === 'Hardware' ? 'on' : 'off']),
]);
export const MODAL_CONTENT_MOBILE = Object.fromEntries(MODAL_SLOTS.map((s) => [ratioKey(s.id), s.shape[1]]));
