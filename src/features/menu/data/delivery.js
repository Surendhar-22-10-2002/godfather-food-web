export const MIN_ORDER_DELIVERY = 7;

export const deliveryAreas = [
  { id: 'driffield', name: 'Driffield', charge: 2.0 },
  { id: 'little-driffield', name: 'Little Driffield', charge: 2.5 },
  { id: 'nafferton', name: 'Nafferton, Skerne & Cran.', charge: 3.0 },
  { id: 'wansford', name: 'Wansford, Garton & Kirk.', charge: 4.0 },
  { id: 'harpham', name: 'Harpham, Kilham & Wetwang', charge: 5.0 },
  { id: 'burton-agnes', name: 'Burton Agnes & N. Frod.', charge: 6.0 },
];

export const deliveryAreaMap = Object.fromEntries(deliveryAreas.map((a) => [a.id, a]));

export function getDeliveryCharge(orderType, areaId) {
  if (orderType !== 'delivery') return 0;
  return deliveryAreaMap[areaId]?.charge ?? null;
}
