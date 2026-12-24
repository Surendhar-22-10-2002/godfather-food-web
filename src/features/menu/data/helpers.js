export const p = (price) => [{ label: null, price }];

export const s = (ten, twelve, sixteen) => [
  { label: '10"', price: ten },
  { label: '12"', price: twelve },
  { label: '16"', price: sixteen },
];

export const k = (med, lrg) => [
  ...(med != null ? [{ label: 'Med', price: med }] : []),
  ...(lrg != null ? [{ label: 'Lrg', price: lrg }] : []),
];

export const b = (quarter, half) => [
  { label: '¼lb', price: quarter },
  ...(half != null ? [{ label: '½lb', price: half }] : []),
];

export const makeItem = (id, category, name, variants, description = '', opts = {}) => ({
  id,
  category,
  name,
  variants,
  description,
  price: Math.min(...variants.map((v) => v.price)),
  vegetarian: Boolean(opts.v),
  badges: opts.badges || [],
  featured: Boolean(opts.featured),
  needsVerification: Boolean(opts.needsVerification),
  descriptionMissing: description.trim().length === 0,
  imageKey: opts.imageKey || null,
});
