import { img } from "@/assets";

export const steps = [
  { n: "01", t: "Choose Destination", d: "Pick the place you want to see and continue.", icon: img.ic0 },
  { n: "02", t: "Make Payment", d: "Secure checkout with clear pricing and no surprises.", icon: img.ic1 },
  { n: "03", t: "Ready For Travelling", d: "Everything is confirmed. Pack and go.", icon: img.ic2 },
];

export const destinations = [
  { name: "Bali", n: 20, src: img.d1 },
  { name: "Mauritius", n: 24, src: img.d2 },
  { name: "Maldives", n: 40, src: img.d3 },
  { name: "Kashmir", n: 32, src: img.d4 },
  { name: "Thailand", n: 36, src: img.d5 },
  { name: "Tokyo", n: 28, src: img.d6 },
  { name: "Amalfi", n: 44, src: img.t2 },
  { name: "Greece", n: 80, src: img.t4 },
];

export const guides = [
  { name: "Murphy", src: img.g1 },
  { name: "Alexis Cox", src: img.g2 },
  { name: "Jules Park", src: img.g3 },
  { name: "Ravi Menon", src: img.g4 },
];

export const clients = [
  { name: "Amelia Warner", role: "Tourist", src: img.c2, text: "From the first message to the last day, everything was smooth. Our guide knew every viewpoint and the best little cafés on the way." },
  { name: "Kavin Martin", role: "Traveler", src: img.c1, text: "We changed the plan twice and the team never complained. The hotels were lovely and the prices were exactly as promised." },
  { name: "Sofia Reyes", role: "Hiker", src: img.g4, text: "I travelled alone for the first time and felt safe all week. The routes were beautiful and the pace was just right." },
  { name: "Daniel Okoye", role: "Explorer", src: img.g3, text: "Great mix of famous places and quiet corners. I'd book the same trip again tomorrow." },
];

export const tours = [
  { name: "Lisbon, Portugal", src: img.t1 },
  { name: "Amalfi Coast, Italy", src: img.t2 },
  { name: "Swiss Alps", src: img.t3 },
  { name: "Bali, Indonesia", src: img.t4 },
];

export const posts = [
  { day: "05", title: "The Top Travel Destinations for Photographers", src: img.b1 },
  { day: "06", title: "The Best Ways to Travel with a Partner", src: img.b2 },
  { day: "07", title: "Top 3 Adventure Destinations", src: img.b3 },
];

export const insta = [img.i1, img.i2, img.i3, img.i4, img.i5, img.i6, img.i7, img.i8];

export const marqueeText = "Adventure ✦ Beaches ✦ Mountains ✦ Culture ✦ City breaks ✦ ".repeat(8);

export const categories = [
  { name: "Cruise Tours", src: img.t2, text: "Sail between sunny islands and historic ports on routes picked for comfort, views and easy planning." },
  { name: "Dark Tourism", src: img.cat, text: "Walk misty forest paths and quiet places with deep stories, guided by people who know the history." },
  { name: "Adventure Trips", src: img.b2, text: "Trails, waterfalls and viewpoints for people who like their holidays active and a little wild." },
  { name: "Beach Holidays", src: img.lady, text: "Turquoise bays, soft sand and slow days, with stays that make doing nothing feel like a plan." },
  { name: "Mountain Treks", src: img.t3, text: "Snowy ridges, alpine villages and clear air, with routes for first-timers and seasoned hikers." },
];
