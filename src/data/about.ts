export type GymRecord = {
  label: string;
  value: string;
};

export type JourneyChapter = {
  id: string;
  title: string;
  subtitle: string;
  periodLabel: string;
  summary: string;
  fontClass: "font-about-school" | "font-about-college" | "font-about-career";
  photos: {
    label: string;
    caption: string;
    src?: string;
  }[];
  isPlaceholderDetails?: boolean;
};

export type OffTheClockItem = {
  id: string;
  title: string;
  caption: string;
  tiltClass: string;
  image?: string;
  imagePosition?: string;
};

export type PopCultureItem = {
  id: string;
  category: string;
  title: string;
  note: string;
  image?: string;
  isPlaceholder?: boolean;
};

export type PlaceItem = {
  id: string;
  name: string;
  tag?: string;
  caption: string;
  image?: string;
  isPlaceholderCaption?: boolean;
};

export const ABOUT_QUICK_NOTES = [
  "AI Engineer by day, strength training & anime fan by evening.",
  "Started as a Full-Stack Developer — still love building products end to end.",
  "Always down for a good swim, cricket or badminton match, or a beach trip.",
  "Dreaming of visiting Japan, Norway / Finland, and Switzerland (real-life Vinland).",
] as const;

export const ABOUT_PHOTO_CAPTIONS = [
  "Siddhant · Bengaluru, India",
  "AI Engineer · Builder & Explorer",
  "Off the clock: Gym, Anime & Sports",
] as const;

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "dav-lalpania",
    title: "DAV Lalpania",
    subtitle: "Early Schooling",
    periodLabel: "School chapter",
    summary:
      "Where the earliest school memories began. Editable space for favorite memories, teachers, and milestones.",
    fontClass: "font-about-school",
    photos: [
      { label: "School Photo Placeholder", caption: "DAV Lalpania campus" },
      { label: "Siddhant Photo Placeholder", caption: "School days snapshot" },
    ],
    isPlaceholderDetails: true,
  },
  {
    id: "bridgeford-school",
    title: "Bridgeford School",
    subtitle: "8th through 12th Standard",
    periodLabel: "8th – 12th Standard",
    summary:
      "Attended from 8th through 12th standard. Editable space for senior-school stories, friendships, and early curiosity in tech.",
    fontClass: "font-about-school",
    photos: [
      { label: "School Photo Placeholder", caption: "Bridgeford School" },
      {
        label: "Siddhant Photo Placeholder",
        caption: "High school memories",
      },
    ],
    isPlaceholderDetails: true,
  },
  {
    id: "college",
    title: "National Institute of Technology, Jamshedpur",
    subtitle: "Undergraduate Years",
    periodLabel: "[Dates Placeholder]",
    summary:
      "Undergraduate years at NIT Jamshedpur. Degree, dates, and highlights will go here once supplied.",
    fontClass: "font-about-college",
    photos: [
      { label: "College Photo Placeholder", caption: "NIT Jamshedpur campus" },
      { label: "Graduation Photo Placeholder", caption: "Graduation day" },
    ],
    isPlaceholderDetails: true,
  },
  {
    id: "ascendion",
    title: "Ascendion",
    subtitle: "First Full-Time Company · [Role Placeholder]",
    periodLabel: "[Dates Placeholder]",
    summary:
      "First full-time engineering role. Role title, dates, key projects, and photos will be added once supplied.",
    fontClass: "font-about-career",
    photos: [
      { label: "Company / Team Photo Placeholder", caption: "Ascendion chapter" },
    ],
    isPlaceholderDetails: true,
  },
  {
    id: "fortive-india",
    title: "Fortive India",
    subtitle: "Second Company · [Role Placeholder]",
    periodLabel: "[Dates Placeholder]",
    summary:
      "Second company in the engineering journey. Role title, dates, and highlights will be added once supplied.",
    fontClass: "font-about-career",
    photos: [
      {
        label: "Siddhant Photo Placeholder",
        caption: "At Fortive India",
      },
    ],
    isPlaceholderDetails: true,
  },
];

export const OFF_THE_CLOCK_ITEMS: OffTheClockItem[] = [
  {
    id: "swimming",
    title: "Swimming",
    caption: "Laps to reset the mind",
    tiltClass: "-rotate-1",
  },
  {
    id: "cricket",
    title: "Cricket",
    caption: "Weekend matches & big chases",
    tiltClass: "rotate-1",
  },
  {
    id: "badminton",
    title: "Badminton",
    caption: "Fast rallies on the court",
    tiltClass: "-rotate-2",
  },
  {
    id: "beaches",
    title: "Beaches",
    caption: "Ocean breeze & quiet horizons",
    tiltClass: "rotate-2",
  },
  {
    id: "movies",
    title: "Movies",
    caption: "Critically acclaimed cinema & series",
    tiltClass: "-rotate-1",
  },
  {
    id: "gym",
    title: "Gym",
    caption: "Consistent strength training",
    tiltClass: "rotate-1",
    image: "/images/About_Me_Gym.jpg",
    imagePosition: "object-top",
  },
];

export const GYM_RECORDS: GymRecord[] = [
  { label: "Bench Press PR", value: "100 kg" },
  { label: "Weighted Squat PR", value: "120 kg" },
  { label: "Pull-ups", value: "15" },
  { label: "Push-ups", value: "40" },
];

export const HOME_INTERESTS = [
  "Anime",
  "Marvel",
  "DC",
  "Movies",
  "Series",
] as const;

export const POP_CULTURE_ITEMS: PopCultureItem[] = [
  {
    id: "favourite-movie",
    category: "Favourite movie",
    title: "[Movie Title Placeholder]",
    note: "Editable note on why this movie stands out.",
    isPlaceholder: true,
  },
  {
    id: "favourite-series",
    category: "Favourite series",
    title: "[Series Title Placeholder]",
    note: "Editable note on favorite seasons or arcs.",
    isPlaceholder: true,
  },
  {
    id: "favourite-anime",
    category: "Favourite anime",
    title: "[Anime Title Placeholder]",
    note: "Editable note on what makes this anime unforgettable.",
    isPlaceholder: true,
  },
  {
    id: "favourite-anime-villain",
    category: "Favourite anime villain",
    title: "[Anime Villain Placeholder]",
    note: "Editable note on their character arc and writing.",
    isPlaceholder: true,
  },
  {
    id: "favourite-anime-protagonist",
    category: "Favourite anime protagonist",
    title: "[Anime Protagonist Placeholder]",
    note: "Editable note on why they resonate.",
    isPlaceholder: true,
  },
  {
    id: "favourite-superhero",
    category: "Favourite superhero",
    title: "[Superhero Placeholder]",
    note: "Editable note from Marvel / DC.",
    isPlaceholder: true,
  },
  {
    id: "favourite-supervillain",
    category: "Favourite supervillain",
    title: "[Supervillain Placeholder]",
    note: "Editable note on an iconic antagonist.",
    isPlaceholder: true,
  },
];

export const PLACES_ON_MAP: PlaceItem[] = [
  {
    id: "japan",
    name: "Japan",
    caption:
      "[Editable caption] Cities, shrines, food, and anime culture on the bucket list.",
    isPlaceholderCaption: true,
  },
  {
    id: "norway-finland",
    name: "Norway / Finland",
    caption:
      "[Editable caption] Fjords, quiet Nordic winters, and chasing the Northern Lights.",
    isPlaceholderCaption: true,
  },
  {
    id: "switzerland",
    name: "Switzerland",
    tag: "real-life Vinland",
    caption:
      "Real-life Vinland — alpine meadows, calm lakes, and mountain trails.",
    isPlaceholderCaption: false,
  },
];

export const CURRENTLY_DATA = {
  learning: [
    "[Topic Placeholder 01]",
    "[Topic Placeholder 02]",
    "[Topic Placeholder 03]",
    "[Topic Placeholder 04]",
    "[Topic Placeholder 05]",
  ],
  watching: {
    tvSeries: {
      title: "[Series Title Placeholder]",
      note: "[Optional short note — editable in src/data/about.ts]",
      isPlaceholder: true,
    },
    anime: {
      title: "[Anime Title Placeholder]",
      note: "[Optional short note — editable in src/data/about.ts]",
      isPlaceholder: true,
    },
  },
  lifeLately:
    "[Editable personal update: a current goal, project, or short note on what I’m focusing on lately.]",
};
