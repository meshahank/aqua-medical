/* ————————————————————————————————————————
   Stillwater House — single source of truth
   Brand facts carried over from the original site;
   imagery is the local, verified pool only.
   ———————————————————————————————————————— */

export const house = {
  name: "Stillwater House",
  sub: "Lakeside retreat & spa",
  established: "est. 1926",
  address: ["Lake Shore Road", "Northern Basin, The Foothills", "United Kingdom"],
  phone: "+44 1768 555 014",
  phoneHref: "tel:+441768555014",
  email: "stay@stillwaterhouse.example",
  demoNote:
    "Demonstration site — forms simulate a request only. Nothing is booked, charged, or sent.",
};

export type Room = {
  no: string;
  name: string;
  img: string;
  alt: string;
  size: string;
  price: string;
  features: string;
};

export const rooms: Room[] = [
  {
    no: "No. 01",
    name: "The Lake Suite",
    img: "/images/experience2.jpg",
    alt: "The Lake Suite: timber walls, a wide bed, and a glass-walled shower opening onto the garden",
    size: "58 m² · Sleeps 2–3",
    price: "From £420 / night",
    features:
      "Private lake terrace, deep soaking tub, and a wood stove — a king bed set under the original pitch-pine beams.",
  },
  {
    no: "No. 02",
    name: "Garden Room",
    img: "/images/room2.jpg",
    alt: "The Garden Room, morning light across the bed, greenery in the window",
    size: "44 m² · Sleeps 2",
    price: "From £310 / night",
    features:
      "A terrace that opens straight into the gardens, an outdoor rain shower, and morning sun across the bed.",
  },
  {
    no: "No. 03",
    name: "Terrace Room",
    img: "/images/terrace.jpg",
    alt: "Two loungers on the terrace at golden hour, the hills beyond",
    size: "40 m² · Sleeps 2",
    price: "From £280 / night",
    features:
      "A private terrace with two loungers and a long view over the hills — and a king or twin arrangement inside.",
  },
  {
    no: "No. 04",
    name: "Cozy Den",
    img: "/images/room3.jpg",
    alt: "The Cozy Den: a deep sofa and layered bedding beside the sleep",
    size: "36 m² · Sleeps 2",
    price: "From £240 / night",
    features:
      "A reading nook, deep armchairs, and a courtyard outlook — the quietest corner of the house.",
  },
];

export const roomNotes: string[] = [
  "Check-in from 15:00, check-out by 11:00 — late departures on request.",
  "Children of all ages are welcome; cots and guards are provided without charge.",
  "Well-behaved dogs stay free in the Garden Room and Cozy Den.",
  "Two-night minimum on summer weekends.",
];

export type Treatment = {
  no: string;
  name: string;
  duration: string;
  price: string;
  description: string;
};

export const treatments: Treatment[] = [
  {
    no: "01",
    name: "Stillwater Signature Ritual",
    duration: "110 minutes",
    price: "£160",
    description:
      "Warm stone massage, a mineral bath, and a facial built from alpine botanicals.",
  },
  {
    no: "02",
    name: "Lakeside Deep Tissue",
    duration: "75 minutes",
    price: "£115",
    description:
      "Focused pressure work for hikers and swimmers, finishing with a cold plunge.",
  },
  {
    no: "03",
    name: "Morning Movement & Sauna",
    duration: "90 minutes",
    price: "£70",
    description:
      "Guided movement on the deck at sunrise, followed by the cedar sauna and herbal tea.",
  },
];

export type Experience = {
  no: string;
  title: string;
  img: string;
  alt: string;
  text: string;
  href: string;
  more: string;
};

export const experiences: Experience[] = [
  {
    no: "01",
    title: "Wood-Fired Dining",
    img: "/images/dining.jpg",
    alt: "A candlelit table at dinner — plated courses, wine, and bread from the embers",
    text: "A menu written each morning around the day's catch, garden vegetables, and breads baked over birch embers.",
    href: "/dining",
    more: "The glasshouse table",
  },
  {
    no: "02",
    title: "Wellness & Spa",
    img: "/images/dining2.jpg",
    alt: "Oil being poured over a guest's back during a treatment",
    text: "A cedar sauna, a small mineral pool, and three treatment rooms that look into nothing but forest.",
    href: "/spa",
    more: "The treatments",
  },
  {
    no: "03",
    title: "Suites & Rooms",
    img: "/images/experience2.jpg",
    alt: "A timber-walled suite with a wide bed and a glass shower opening to the garden",
    text: "Twelve rooms, no two alike — warm timber, washed linen, and the water at every window.",
    href: "/rooms",
    more: "The rooms",
  },
];

export const stats = [
  { value: "1926", label: "Built on the water" },
  { value: "2019", label: "Restored, and the brief kept" },
  { value: "12", label: "Rooms & suites, no two alike" },
  { value: "30", label: "Mile sourcing radius" },
];

export const quote = {
  text: "Keep the quiet, keep the wood.",
  source: "The 2019 restoration brief",
};
