import { defineQuery } from "next-sanity";

// Image fields the site needs to build a cropped URL and alt text.
const imageProjection = `{ asset, crop, hotspot, alt }`;

export const homePageQuery =
  defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
  heroLabel,
  heroHeading,
  heroLead,
  heroImage${imageProjection},
  calendarIntro,
  activitiesIntro,
  aboutBody,
  aboutQuote,
  aboutImage${imageProjection},
  seoTitle,
  seoDescription
}`);

export const siteSettingsQuery =
  defineQuery(`*[_type == "siteSettings" && _id == "siteSettings"][0]{
  streetAddress,
  postalArea,
  email,
  phone,
  facebookUrl,
  defaultDescription,
  shareImage${imageProjection}
}`);

// In the order the editor set with drag-and-drop.
export const activitiesQuery =
  defineQuery(`*[_type == "activity"] | order(orderRank){
  _id,
  title,
  description,
  icon
}`);
