export const site = {
  name: 'The Godfather Food',
  shortName: 'The Godfather',
  tagline: 'Artisan Pizzas, Steaming Kebabs & Italian Specialties',
  locality: 'Driffield',
  address: '25 Mill St, Driffield, YO25 6TN',
  addressLines: ['25 Mill St', 'Driffield', 'YO25 6TN'],
  phoneDisplay: '01377 272 632',
  phoneHref: 'tel:+441377272632',
  website: 'www.thegodfatherdriffield.co.uk',
  url: 'https://www.thegodfatherdriffield.co.uk',
  email: null,
  hours: [
    { days: 'Sunday – Thursday', label: 'Sun – Thu', opens: '3:30 PM', closes: '11:00 PM', open: '15:30', close: '23:00' },
    { days: 'Friday – Saturday', label: 'Fri – Sat', opens: '3:30 PM', closes: '1:00 AM', open: '15:30', close: '25:00' },
  ],
  orderNote: 'Online ordering hours follow our kitchen hours. Last delivery orders may close earlier depending on demand.',
  allergenNote:
    'Please inform our friendly staff of any dietary requirements. Some dishes may contain or come into contact with nuts, gluten, dairy, eggs, soy, sulphites, celery, mustard, sesame or other allergens. Full allergen information is available on request.',
  deliveryNote: 'Delivery minimum order £7.00. Delivery charges are set by area and shown at checkout.',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Special Offers', to: '/offers' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function getOpeningStatus(now = new Date()) {
  const day = now.getDay(); // 0 Sun ... 6 Sat
  const minutes = now.getHours() * 60 + now.getMinutes();
  const isFriSat = day === 5 || day === 6;
  const open = isFriSat ? 15 * 60 + 30 : 15 * 60 + 30;
  const close = isFriSat ? 25 * 60 : 23 * 60;
  const current = minutes + (minutes < open ? 24 * 60 : 0);
  const isOpen = current >= open && current < close;
  return {
    isOpen,
    label: isOpen ? 'Open now' : 'Closed now',
    todayHours: isFriSat ? '3:30 PM – 1:00 AM' : '3:30 PM – 11:00 PM',
  };
}
