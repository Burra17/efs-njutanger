// Placeholder for the Sanity singleton `siteSettings`; #24 replaces this with a query.
export type SiteSettings = {
  streetAddress: string;
  postalArea: string;
  email?: string;
  phone?: string;
  facebookUrl?: string;
};

export const siteSettings: SiteSettings = {
  streetAddress: "Njutångersvägen 30",
  postalArea: "825 92 Njutånger",
  email: "katarina.svedman@efs.nu",
  facebookUrl: "https://www.facebook.com/profile.php?id=61571865475986",
};
