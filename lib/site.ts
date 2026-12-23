// Site-wide configurable facts — edit here, no code changes needed.
export const site = {
  name: "Dasha Cabin",
  domain: "dashacabin.example.com", // [PLACEHOLDER] replace with real domain
  email: "contact@dashacabin.example", // [PLACEHOLDER]
  emailPending: {
    ro: "Adresa de email va fi adăugată în momentul deschiderii.",
    en: "The email address will be added when the cabin opens.",
  },
  phone: "+40 700 000 XXX",
  whatsapp: "40700000000", // [PLACEHOLDER] WhatsApp number, digits only
  mapsUrl: "https://maps.app.goo.gl/rkHRhfY4Z6up1UXcA",
  instagramUrl: "https://www.instagram.com/dasha.cabin",
  mapsEmbed:
    "https://maps.google.com/maps?q=46.6382295,23.085601&hl=ro&z=14&output=embed",
  coords: { lat: 46.6382295, lng: 23.085601 },
  mapsDirUrl:
    "https://www.google.com/maps/dir/?api=1&destination=46.6382295%2C23.085601",
  wazeUrl: "https://waze.com/ul?ll=46.6382295%2C23.085601&navigate=yes",
  locality: { ro: "Măguri, comuna Măguri-Răcătău, jud. Cluj", en: "Măguri village, Măguri-Răcătău commune, Cluj county" },
  formspree: "https://formspree.io/f/YOUR_FORM_ID", // [PLACEHOLDER]
  capacity: { guests: 6, bedrooms: 3, bathrooms: 3 },
  pets: true,
  cleaningFee: 350, // [PLACEHOLDER] lei
  rates: [
    { season: { ro: "Primăvară", en: "Spring" }, night: 1500, week: 8500, minStay: 2 },
    { season: { ro: "Vară", en: "Summer" }, night: 1900, week: 11000, minStay: 2 },
    { season: { ro: "Toamnă", en: "Autumn" }, night: 1900, week: 11000, minStay: 2 },
    { season: { ro: "Iarnă", en: "Winter" }, night: 1500, week: 8500, minStay: 2 },
    { season: { ro: "Paște", en: "Easter" }, night: 3500, week: null, minStay: 3 },
    { season: { ro: "Crăciun", en: "Christmas" }, night: 4500, week: null, minStay: 3 },
    { season: { ro: "Revelion", en: "New Year's Eve" }, night: 6000, week: null, minStay: 3 },
  ],
};
