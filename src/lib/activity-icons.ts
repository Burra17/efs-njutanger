// Fixed set of activity icons. The keys are stored in Sanity and mapped to
// SVGs on the site (#22); the titles are the Swedish labels in the Studio.
export const activityIcons = [
  { value: "cross", title: "Kors" },
  { value: "children", title: "Barn och unga" },
  { value: "coffee", title: "Fika och gemenskap" },
  { value: "music", title: "Musik och sång" },
  { value: "book", title: "Bibel och samtal" },
  { value: "heart", title: "Bön och omsorg" },
  { value: "users", title: "Grupp och möten" },
] as const;

export type ActivityIcon = (typeof activityIcons)[number]["value"];
